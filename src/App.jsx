import React from "react";
import { MotionConfig } from "motion/react";
import Home from "./Pages/Home";
import Work from "./Pages/work";
import Exp from "./Pages/Exp";
import Edu from "./Pages/Edu";
import Skills from "./Components/Skills";
import Certificate from "./Pages/cert";
import About from "./Pages/About";
import Contact from "./Pages/Contact";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen w-full bg-[#060506] text-[#F5EFEA]">
        <Home />
        <Work />
        <Exp />
        <Skills />
        <Edu />
        <Certificate />
        <About />
        <Contact />
      </main>
    </MotionConfig>
  );
}

export default App;
