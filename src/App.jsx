import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AmbientBackground } from './components/AmbientBackground.jsx';
import { About } from './components/About.jsx';
import { Contact } from './components/Contact.jsx';
import { Credentials } from './components/Credentials.jsx';
import { CustomCursor } from './components/CustomCursor.jsx';
import { Education } from './components/Education.jsx';
import { Experience } from './components/Experience.jsx';
import { Footer } from './components/Footer.jsx';
import { Hero } from './components/Hero.jsx';
import { Navbar } from './components/Navbar.jsx';
import { PortfolioAssistant } from './components/PortfolioAssistant.jsx';
import { ProjectModal } from './components/ProjectModal.jsx';
import { Projects } from './components/Projects.jsx';
import { ResumeNoticeModal } from './components/ResumeNoticeModal.jsx';
import { Skills } from './components/Skills.jsx';
import { PROFILE } from './data/portfolio.js';

export function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeNoticeOpen, setResumeNoticeOpen] = useState(false);

  const handleDownloadResume = useCallback(async () => {
    try {
      const response = await fetch(PROFILE.resumeUrl, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (!response.ok || !contentType.toLowerCase().includes('application/pdf')) {
        setResumeNoticeOpen(true);
        return;
      }

      const link = document.createElement('a');
      link.href = PROFILE.resumeUrl;
      link.download = 'Sudarshan_Shelke_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      setResumeNoticeOpen(true);
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#05070B] text-[#F4F7FB]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-full focus:bg-cyan-400 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-slate-950"
        >
          Skip to main content
        </a>

        <AmbientBackground />
        <CustomCursor />
        <Navbar onDownloadResume={handleDownloadResume} />

        <main id="main-content" className="relative">
          <Hero onDownloadResume={handleDownloadResume} />
          <About />
          <Skills />
          <Projects onSelectProject={setSelectedProject} />
          <Experience />
          <Education />
          <Credentials />
          <Contact />
        </main>

        <Footer />

        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        <ResumeNoticeModal open={resumeNoticeOpen} onClose={() => setResumeNoticeOpen(false)} />
        <PortfolioAssistant />
      </div>
    </MotionConfig>
  );
}

export default App;
