import { motion } from "framer-motion";

function Education() {
  return (
    <motion.section
      id="education"
      className="py-24"
      initial={{opacity:0,y:50}}
      whileInView={{opacity:1,y:0}}
      transition={{duration:0.8}}
      viewport={{once:true}}
    >

      <h1 className="text-5xl text-cyan-400 font-bold text-center mb-16">
        Education
      </h1>

      <div className="max-w-4xl mx-auto bg-slate-800 p-8 rounded-2xl">

        <h2 className="text-2xl font-bold">
          Dayananda Sagar College of Engineering
        </h2>

        <p className="mt-3 text-gray-300">
          Bachelor of Engineering
        </p>

        <p className="text-gray-400">
          Information Science and Engineering
        </p>

        <p className="text-cyan-300 mt-3">
          2023 - 2027
        </p>

        <p className="mt-3">
          CGPA : 9.32 / 10
        </p>

      </div>

    </motion.section>
  );
}

export default Education;