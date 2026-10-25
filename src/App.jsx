import { MotionConfig } from "framer-motion";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Practice from "./components/Practice";
import Projects from "./components/Projects";
import Stack from "./components/Stack";
import Writing from "./components/Writing";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Practice />
        <Writing />
        <Stack />
      </main>
      <Contact />
    </MotionConfig>
  );
}

export default App;
