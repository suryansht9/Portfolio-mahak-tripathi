import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { AdminLogin } from './components/admin/AdminLogin';
import { BackToTop } from './components/BackToTop';
import { Contact } from './components/Contact';
import { Contributions } from './components/Contributions';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Expertise } from './components/Expertise';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Languages } from './components/Languages';
import { Navbar } from './components/Navbar';
import { ResumeSection } from './components/ResumeSection';
import { ScrollProgress } from './components/ScrollProgress';
import { Strengths } from './components/Strengths';
import { Tools } from './components/Tools';
import { ProfileProvider } from './context/ProfileContext';
import { verifyIsAdmin } from './lib/profileService';
import { isSupabaseConfigured, supabase } from './lib/supabase';

function isAdminPath(): boolean {
  return window.location.pathname.startsWith('/admin') || window.location.hash === '#/admin';
}

function PortfolioShell() {
  const [view, setView] = useState<'public' | 'admin'>(() =>
    isAdminPath() ? 'admin' : 'public'
  );
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [checkingSession, setCheckingSession] = useState<boolean>(isSupabaseConfigured);

  useEffect(() => {
    const onPopState = () => {
      setView(isAdminPath() ? 'admin' : 'public');
    };
    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onPopState);
    };
  }, []);

  useEffect(() => {
    const robotsMeta = document.querySelector('meta[name="robots"]');
    if (robotsMeta) {
      robotsMeta.setAttribute('content', view === 'admin' ? 'noindex, nofollow' : 'index, follow');
    }
  }, [view]);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setCheckingSession(false);
      return;
    }

    let mounted = true;
    (async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!mounted) return;
      if (session?.user) {
        const ok = await verifyIsAdmin(session.user.id);
        if (mounted && ok) {
          setAdminEmail(session.user.email ?? 'Admin');
        }
      }
      if (mounted) setCheckingSession(false);
    })();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session?.user) {
        setAdminEmail(null);
      }
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const openAdmin = () => {
    window.history.pushState({}, '', '/admin');
    setView('admin');
    window.scrollTo({ top: 0 });
  };

  const openPublic = () => {
    window.history.pushState({}, '', '/');
    setView('public');
    window.scrollTo({ top: 0 });
  };

  if (view === 'admin') {
    if (checkingSession) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#F7F9FC] text-sm text-[#697586]">
          Verifying administrator session...
        </div>
      );
    }

    if (!adminEmail) {
      return (
        <AdminLogin
          onAuthenticated={(email) => setAdminEmail(email)}
          onExit={openPublic}
        />
      );
    }

    return (
      <AdminDashboard
        adminEmail={adminEmail}
        onExit={openPublic}
        onSignedOut={() => setAdminEmail(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-[#202A35]">
      <ScrollProgress />
      <Navbar onOpenAdmin={openAdmin} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Expertise />
        <Tools />
        <Contributions />
        <ResumeSection />
        <Education />
        <Strengths />
        <Languages />
        <Contact />
      </main>
      <Footer onOpenAdmin={openAdmin} />
      <BackToTop />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ProfileProvider>
        <PortfolioShell />
      </ProfileProvider>
    </MotionConfig>
  );
}
