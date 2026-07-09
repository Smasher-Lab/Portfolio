import { useState, useEffect } from "react";
import Navbar from "./components/navbar";
import Hero from "./components/Hero";
import About from "./components/about";
import Skills from "./components/skills";
import CodingProfiles from "./components/CodingProfiles";
import Projects from "./components/projects";
import Contact from "./components/contact";
import Footer from "./components/footer";
import ResumeModal from "./components/ResumeModal";
import scrollReveal from "./scrollReveal";

function App() {
  const [theme, setTheme] = useState("dark");
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    scrollReveal();
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className={theme === "light" ? "light" : ""}>
      <Navbar 
        toggleTheme={toggleTheme} 
        theme={theme} 
        onOpenResume={() => setIsResumeOpen(true)} 
      />
      <Hero onOpenResume={() => setIsResumeOpen(true)} />
      <About />
      <Skills />
      <CodingProfiles />
      <Projects />
      <Contact />
      <Footer />

      {/* Resume Popup */}
      <ResumeModal 
        isOpen={isResumeOpen} 
        onClose={() => setIsResumeOpen(false)} 
      />
    </div>
  );
}

export default App;
