import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/contact";
import Footer from "./components/Footer";

function App() {
  const divider = (
    <div className="max-w-6xl mx-auto px-6 relative z-10">
      <motion.div
        className="h-[1px] bg-gradient-to-r from-transparent via-cyan-500/25 to-transparent"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
        viewport={{ once: true }}
      />
    </div>
  );

  return (
    <div className="bg-slate-950 text-white min-h-screen relative overflow-x-hidden">
      
      {/* Background Floating Ambient Dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div
          className="absolute w-4.5 h-4.5 rounded-full bg-cyan-500/10 blur-[2px] left-[8%] top-[12%]"
          animate={{ y: [0, -35, 0], x: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 9, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-3.5 h-3.5 rounded-full bg-blue-500/15 blur-[1px] right-[10%] top-[25%]"
          animate={{ y: [0, 45, 0], x: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 13, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-5.5 h-5.5 rounded-full bg-cyan-400/10 blur-[3px] left-[15%] top-[48%]"
          animate={{ y: [0, -50, 0], x: [0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 11, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-3 h-3 rounded-full bg-cyan-500/15 blur-[1px] right-[12%] top-[72%]"
          animate={{ y: [0, -30, 0], x: [0, 25, 0] }}
          transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-5 h-5 rounded-full bg-blue-500/10 blur-[2px] left-[12%] top-[88%]"
          animate={{ y: [0, 30, 0], x: [0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
        />
      </div>

      <Navbar />

      <Hero />
      
      {divider}
      <About />

      {divider}
      <Skills />

      {divider}
      <Projects />

      {divider}
      <Contact />

      <Footer />
    </div>
  );
}

export default App;