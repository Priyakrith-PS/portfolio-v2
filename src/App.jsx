import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NexusGate } from "./components/NexusGate";
import { HexGrid } from "./components/BackgroundFX";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { FeaturedProjects } from "./components/FeaturedProjects";
import { ProjectGalaxy } from "./components/ProjectGalaxy";
import { SkillsMatrix } from "./components/SkillsMatrix";
import { ContactTerminal } from "./components/ContactTerminal";
import { ChatWidget } from "./components/ChatWidget";

function App() {
  const [entered, setEntered] = useState(false);
  const [visitor, setVisitor] = useState({ name: "", role: "" });

  const handleComplete = (name, role) => {
    setVisitor({ name, role });
    setEntered(true);
  };

  return (
    <>
      <AnimatePresence>
        {!entered && (
          <motion.div key="gate" exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
            <NexusGate onComplete={handleComplete} />
          </motion.div>
        )}
      </AnimatePresence>

      {entered && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.3 }}>
          <HexGrid />
          <Navbar />
          <main>
            <Hero visitor={visitor} />
            <About />
            <FeaturedProjects />
            <ProjectGalaxy />
            <SkillsMatrix />
            <ContactTerminal />
          </main>
          <ChatWidget />
        </motion.div>
      )}
    </>
  );
}

export default App;
