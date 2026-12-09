import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import ScrollProgress from './components/ui/ScrollProgress';
import BackToTop from './components/ui/BackToTop';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MLBEdgePro from './components/MLBEdgePro';
import Coursework from './components/Coursework';
import CaseStudiesIndex from './components/case-studies/CaseStudiesIndex';
import BrooklinenBackstage from './components/case-studies/BrooklinenBackstage';
import HeadzAintReady from './components/case-studies/HeadzAintReady';
import SavageEntertainment from './components/case-studies/SavageEntertainment';
import NCMRedesign from './components/case-studies/NCMRedesign';
import Monarca from './components/case-studies/Monarca';

function SectionDivider() {
  return (
    <div className="mx-auto max-w-4xl px-6">
      <div className="gradient-divider" />
    </div>
  );
}

function Home() {
  return (
    <main>
      <Hero />
      <SectionDivider />
      <Experience />
      <SectionDivider />
      <Projects />
      <SectionDivider />
      <About />
      <SectionDivider />
      <Contact />
    </main>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function AppShell({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = React.useState(() => {
    if (typeof window === 'undefined') return false;
    const theme = localStorage.getItem('theme');
    if (theme === 'dark') return true;
    if (theme === 'light') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  return (
    <div className="portfolio-page-bg min-h-screen text-[var(--fg)] transition-colors duration-300">
      <ScrollProgress />
      <Header isDark={isDark} toggleDark={() => setIsDark((d) => !d)} />
      {children}
      <Footer />
      <BackToTop />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter basename="/portfolio">
      <ScrollToTop />
      <AppShell>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/case-studies" element={<CaseStudiesIndex />} />
          <Route path="/mlb-edge-pro" element={<MLBEdgePro />} />
          <Route path="/brooklinen" element={<BrooklinenBackstage />} />
          <Route path="/headz" element={<HeadzAintReady />} />
          <Route path="/savage" element={<SavageEntertainment />} />
          <Route path="/ncm" element={<NCMRedesign />} />
          <Route path="/monarca" element={<Monarca />} />
          <Route path="/coursework" element={<Coursework />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  );
}

export default App;
