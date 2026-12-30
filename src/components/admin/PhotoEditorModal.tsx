import { type PointerEvent, useEffect, useRef, useState } from 'react';
import { Check, Move, RotateCcw, Upload, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { PhotoPosition } from '../../types/profile';

interface PhotoEditorModalProps {
  open: boolean;
  title: string;
  initialImageUrl?: string;
  initialPosition?: PhotoPosition;
  aspectRatio?: 'portrait' | 'square';
  onClose: () => void;
  onApply: (blob: Blob | null, position: PhotoPosition, fileName: string) => void;
}

export function PhotoEditorModal({
  open,
  title,
  initialImageUrl,
  initialPosition = { x: 50, y: 25 },
  aspectRatio = 'portrait',
  onClose,
  onApply,
}: PhotoEditorModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  const [imageSrc, setImageSrc] = useState<string>(initialImageUrl || '');
  const [hasNewFile, setHasNewFile] = useState(false);
  const [fileName, setFileName] = useState('profile-photo.webp');
  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState<PhotoPosition>(initialPosition);
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0, posX: 50, posY: 25 });
  const [error, setError] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (!open) return;
    setImageSrc(initialImageUrl || '');
    setPosition(initialPosition);
    setZoom(1);
    setHasNewFile(false);
    setError(null);
  }, [open, initialImageUrl, initialPosition]);

  if (!open) return null;

  const handleFileChange = (file: File | undefined) => {
    if (!file) return;
    setError(null);

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Please choose a JPG, PNG, or WebP photograph.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Please select a photograph smaller than 5 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setImageSrc(String(reader.result));
      setHasNewFile(true);
      setFileName(file.name);
      setZoom(1);
      setPosition({ x: 50, y: 25 });
    };
    reader.onerror = () => setError('Could not read the selected image.');
    reader.readAsDataURL(file);
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!imageSrc) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    setDragStart({
      x: e.clientX,
      y: e.clientY,
      posX: position.x,
      posY: position.y,
    });
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const dx = ((e.clientX - dragStart.x) / rect.width) * 100;
    const dy = ((e.clientY - dragStart.y) / rect.height) * 100;

    setPosition({
      x: Math.max(0, Math.min(100, Math.round(dragStart.posX - dx))),
      y: Math.max(0, Math.min(100, Math.round(dragStart.posY - dy))),
    });
  };

  const handlePointerUp = () => setDragging(false);

  const exportCroppedBlob = async (): Promise<Blob | null> => {
    if (!imageSrc || !imgRef.current) return null;
    if (!hasNewFile && zoom === 1) {
      // Only framing position changed; no re-encode needed
      return null;
    }

    const img = imgRef.current;
    const natW = img.naturalWidth;
    const natH = img.naturalHeight;
    if (!natW || !natH) return null;

    const targetRatio = aspectRatio === 'portrait' ? 4 / 5 : 1;
    const outW = aspectRatio === 'portrait' ? 960 : 900;
    const outH = Math.round(outW / targetRatio);

    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // Compute cover crop source rectangle honoring zoom & object-position
    const imgRatio = natW / natH;
    let baseCropW = natW;
    let baseCropH = natH;
    if (imgRatio > targetRatio) {
      baseCropW = natH * targetRatio;
    } else {
      baseCropH = natW / targetRatio;
    }

    const cropW = baseCropW / zoom;
    const cropH = baseCropH / zoom;
    const maxShiftX = Math.max(0, natW - cropW);
    const maxShiftY = Math.max(0, natH - cropH);
    const sx = (position.x / 100) * maxShiftX;
    const sy = (position.y / 100) * maxShiftY;

    ctx.drawImage(img, sx, sy, cropW, cropH, 0, 0, outW, outH);

    return new Promise<Blob | null>((resolve) => {
      canvas.toBlob((blob) => resolve(blob), 'image/webp', 0.92);
    });
  };

  const handleConfirm = async () => {
    if (!imageSrc) {
      setError('Please upload a photograph first.');
      return;
    }
    setProcessing(true);
    setError(null);
    try {
      const blob = await exportCroppedBlob();
      const finalPos = blob ? { x: 50, y: 50 } : position;
      onApply(blob, finalPos, fileName);
      onClose();
    } catch {
      setError('Unable to crop this image. If it is loaded from another domain, re-upload it first.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0E2038]/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E3E9F2] px-6 py-4">
          <div>
            <h3 className="font-heading text-lg font-bold text-[#142B49]">{title}</h3>
            <p className="text-xs text-[#697586]">
              Upload, drag to reposition, and zoom to frame your photograph cleanly.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo editor"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E3E9F2] text-[#697586] hover:bg-[#F7F9FC] hover:text-[#142B49]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-12">
            {/* Interactive Crop Frame */}
            <div className="sm:col-span-7">
              <div
                ref={frameRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className={`relative mx-auto w-full max-w-[320px] overflow-hidden rounded-2xl border-2 border-dashed ${
                  imageSrc
                    ? 'cursor-grab border-[#4779A8]/60 active:cursor-grabbing'
                    : 'border-[#CBD7E6]'
                } bg-[#F7F9FC] select-none ${
                  aspectRatio === 'portrait' ? 'aspect-[4/5]' : 'aspect-square'
                }`}
              >
                {imageSrc ? (
                  <>
                    <img
                      ref={imgRef}
                      src={imageSrc}
                      alt="Crop preview"
                      crossOrigin="anonymous"
                      draggable={false}
                      className="h-full w-full object-cover transition-transform duration-75"
                      style={{
                        objectPosition: `${position.x}% ${position.y}%`,
                        transform: `scale(${zoom})`,
                        transformOrigin: `${position.x}% ${position.y}%`,
                      }}
                    />
                    <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-center gap-1.5 rounded-full bg-[#142B49]/75 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                      <Move className="h-3 w-3" />
                      Drag to reposition
                    </div>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-[#697586] transition-colors hover:text-[#142B49]"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEF3F9] text-[#4779A8]">
                      <Upload className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-semibold text-[#142B49]">Choose Photograph</span>
                    <span className="text-xs">JPG, PNG, or WebP (max 5 MB)</span>
                  </button>
                )}
              </div>
            </div>

            {/* Controls */}
            <div className="flex flex-col justify-between gap-5 sm:col-span-5">
              <div className="space-y-5">
                <div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) => handleFileChange(e.target.files?.[0])}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#CBD7E6] bg-white px-4 py-2.5 text-sm font-medium text-[#142B49] transition-colors hover:bg-[#EEF3F9]"
                  >
                    <Upload className="h-4 w-4 text-[#4779A8]" />
                    {imageSrc ? 'Replace Photograph' : 'Upload Photograph'}
                  </button>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.12em] text-[#203F63]">
                    <span>Zoom</span>
                    <span>{zoom.toFixed(2)}x</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ZoomOut className="h-4 w-4 text-[#697586]" />
                    <input
                      type="range"
                      min={1}
                      max={2.5}
                      step={0.05}
                      value={zoom}
                      disabled={!imageSrc}
                      onChange={(e) => setZoom(parseFloat(e.target.value))}
                      className="w-full accent-[#142B49]"
                    />
                    <ZoomIn className="h-4 w-4 text-[#697586]" />
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="mb-1 flex justify-between text-xs font-medium text-[#697586]">
                      <span>Horizontal Focus</span>
                      <span>{position.x}%</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={position.x}
                      disabled={!imageSrc}
                      onChange={(e) =>
                        setPosition((prev) => ({ ...prev, x: Number(e.target.value) }))
                      }
                      className="w-full accent-[#4779A8]"
                    />
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between text-xs font-medium text-[#697586]">
                      <span>Vertical Focus</span>
                      <span>{position.y}%</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={position.y}
                      disabled={!imageSrc}
                      onChange={(e) =>
                        setPosition((prev) => ({ ...prev, y: Number(e.target.value) }))
                      }
                      className="w-full accent-[#4779A8]"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  disabled={!imageSrc}
                  onClick={() => {
                    setZoom(1);
                    setPosition({ x: 50, y: 25 });
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4779A8] hover:text-[#142B49] disabled:opacity-40"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Framing
                </button>
              </div>

              {error && (
                <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                  {error}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 border-t border-[#E3E9F2] bg-[#F7F9FC] px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#CBD7E6] bg-white px-4 py-2 text-sm font-medium text-[#202A35] hover:bg-[#EEF3F9]"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!imageSrc || processing}
            onClick={handleConfirm}
            className="inline-flex items-center gap-2 rounded-lg bg-[#142B49] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#203F63] disabled:opacity-50"
          >
            <Check className="h-4 w-4" />
            {processing ? 'Processing...' : 'Apply Photograph'}
          </button>
        </div>
      </div>
    </div>
  );
}
