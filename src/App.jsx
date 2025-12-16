import { useState, useEffect } from "react";
import Navbar from "./components/navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import scrollReveal from "./scrollReveal";
import About from "./components/About";
import Footer from "./components/footer";

function App() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    scrollReveal();
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className={theme === "light" ? "light" : ""}>
      <Navbar toggleTheme={toggleTheme} theme = {theme} />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
