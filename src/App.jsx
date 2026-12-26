import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ThemeProvider } from './context/ThemeContext';
import { SoundProvider } from './context/SoundContext';
import { CinematicBackground } from './components/CinematicBackground';
import { Navbar } from './components/Navbar';
import { HomeSection } from './sections/HomeSection';
import { AboutSection } from './sections/AboutSection';
import { SkillsSection } from './sections/SkillsSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { EducationSection } from './sections/EducationSection';
import { AchievementsSection } from './sections/AchievementsSection';
import { ContactSection } from './sections/ContactSection';
import './styles/glass.css';
import './styles/portfolio.css';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    let fontCancelled = false;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!fontCancelled) ScrollTrigger.refresh();
      });
    }

    return () => {
      fontCancelled = true;
    };
  }, []);

  return (
    <ThemeProvider>
      <SoundProvider>
        <CinematicBackground />
        <Navbar />

        <main className="portfolio-main">
          <HomeSection />
          <AboutSection />
          <SkillsSection />
          <ExperienceSection />
          <ProjectsSection />
          <EducationSection />
          <AchievementsSection />
          <ContactSection />
        </main>
      </SoundProvider>
    </ThemeProvider>
  );
}

export default App;
