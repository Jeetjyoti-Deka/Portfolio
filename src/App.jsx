import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import ScrollDown from "./components/ScrollDown";
import Skills from "./components/Skills";

import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";

function App() {
  return (
    <main className="overflow-x-hidden w-full relative">
      <DndProvider backend={HTML5Backend}>
        <Navbar />
        <Hero />
        <ScrollDown />
        <Skills />
        <Projects />
        <Footer />
      </DndProvider>
    </main>
  );
}

export default App;
