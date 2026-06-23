import { motion } from "framer-motion";

function Resume() {
  return (
    <motion.section
      id="resume"
      className="py-24 text-center"
      initial={{opacity:0,y:50}}
      whileInView={{opacity:1,y:0}}
      transition={{duration:0.8}}
      viewport={{once:true}}
    >

      <h1 className="text-5xl text-cyan-400 font-bold mb-10">
        Resume
      </h1>

      <div className="flex justify-center gap-6">

        <a
          href="/resume.pdf"
          target="_blank"
          className="bg-cyan-500 px-6 py-3 rounded-xl text-black font-bold"
        >
          View Resume
        </a>

        <a
          href="/resume.pdf"
          download
          className="border border-cyan-400 px-6 py-3 rounded-xl"
        >
          Download Resume
        </a>

      </div>

    </motion.section>
  );
}

export default Resume;