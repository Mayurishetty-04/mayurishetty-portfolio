import { FaGithub, FaLinkedin } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";

function Hero() {
  return (
    <motion.section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center text-center px-6"
      initial={{ opacity: 0, y: 80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <motion.h1
        className="text-5xl md:text-7xl font-bold leading-tight"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Hi, I'm{" "}
        <span className="text-cyan-400">
          Mayuri J Shetty
        </span>
      </motion.h1>

      <TypeAnimation
        sequence={[
          "Full Stack Developer",
          2000,
          "AI Enthusiast",
          2000,
          "Software Engineer",
          2000,
          "Problem Solver",
          2000,
        ]}
        wrapper="h2"
        speed={50}
        repeat={Infinity}
        className="text-2xl md:text-4xl mt-8 text-gray-300 font-medium"
      />

      <p className="mt-8 text-gray-400 max-w-3xl text-lg leading-8">
        Passionate about Full Stack Development, Artificial Intelligence,
        and building innovative software solutions that create meaningful
        real-world impact.
      </p>

      <div className="flex flex-wrap justify-center gap-5 mt-12">
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold px-7 py-3 rounded-xl transition duration-300"
        >
          View Resume
        </a>

        <a
          href="/resume.pdf"
          download
          className="border border-cyan-400 hover:bg-cyan-400 hover:text-black px-7 py-3 rounded-xl transition duration-300"
        >
          Download Resume
        </a>
      </div>

      <div className="flex gap-10 text-4xl mt-12">
        <a
          href="https://github.com/Mayurishetty-04"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-cyan-400 hover:scale-125 transition duration-300"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/mayuri-j-shetty-9852462a2/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-cyan-400 hover:scale-125 transition duration-300"
        >
          <FaLinkedin />
        </a>
      </div>

      <motion.div
        className="absolute bottom-10 text-gray-500 text-sm animate-bounce"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        ↓ Scroll Down
      </motion.div>
    </motion.section>
  );
}

export default Hero;