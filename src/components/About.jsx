import { motion } from "framer-motion";
import { FaLaptopCode, FaBrain, FaLightbulb, FaBookOpen } from "react-icons/fa";

function About() {
  const cards = [
    {
      title: "Full Stack Development",
      desc: "Building scalable and modern web applications.",
      icon: <FaLaptopCode className="text-2xl text-cyan-400" />,
      iconBg: "bg-cyan-500/10 border-cyan-500/30"
    },
    {
      title: "Artificial Intelligence",
      desc: "Developing intelligent solutions using AI and emerging technologies.",
      icon: <FaBrain className="text-2xl text-purple-400" />,
      iconBg: "bg-purple-500/10 border-purple-500/30"
    },
    {
      title: "Problem Solving",
      desc: "Creating impactful real-world solutions through technology.",
      icon: <FaLightbulb className="text-2xl text-amber-400" />,
      iconBg: "bg-amber-500/10 border-amber-500/30"
    },
    {
      title: "Continuous Learning",
      desc: "Passionate about learning and adapting to new technologies.",
      icon: <FaBookOpen className="text-2xl text-emerald-400" />,
      iconBg: "bg-emerald-500/10 border-emerald-500/30"
    }
  ];

  return (
    <motion.section
      id="about"
      className="relative py-24 px-6 overflow-hidden min-h-screen flex flex-col justify-center items-center"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      {/* Background glowing blobs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-cyan-500/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[300px] h-[300px] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Top Centered Content: Heading & Paragraph */}
      <div className="max-w-4xl text-center mb-16 relative z-10">
        <h1 className="text-6xl font-bold text-cyan-400 mb-6">
          About Me
        </h1>
        
        <p className="text-gray-300 text-2xl leading-10 max-w-3xl mx-auto">
          I am an aspiring Software Engineer and Information Science student passionate about
          building scalable full-stack applications and intelligent AI systems. I focus on
          creating clean, efficient, and user-centric solutions that solve real-world problems.
        </p>

        {/* Centered Glowing Gradient Divider */}
        <div className="h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent w-full max-w-lg mx-auto mt-8 shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
      </div>

      {/* Bottom Grid: Left Illustration & Right Vertical Card Stack */}
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        
        {/* Left Column: Animated Futuristic Tech Illustration */}
        <div className="lg:col-span-6 relative w-full h-[400px] flex items-center justify-center">
          {/* Inner ambient glow */}
          <div className="absolute w-48 h-48 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />
          
          {/* Rotating Wireframe Ring 1 */}
          <motion.div
            className="absolute border border-cyan-500/30 rounded-full"
            style={{ width: 300, height: 300, rotateX: 60, rotateY: 30 }}
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
          />

          {/* Rotating Wireframe Ring 2 */}
          <motion.div
            className="absolute border border-blue-400/20 rounded-full"
            style={{ width: 240, height: 240, rotateX: 45, rotateY: -30 }}
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
          />

          {/* Rotating Wireframe Ring 3 */}
          <motion.div
            className="absolute border border-cyan-400/40 border-dashed rounded-full"
            style={{ width: 180, height: 180, rotateX: 75, rotateY: 15 }}
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
          />

          {/* Central Pulsing Tech Core */}
          <motion.div
            className="absolute w-28 h-28 rounded-full bg-gradient-to-tr from-cyan-900/80 to-slate-950 border-2 border-cyan-400/80 shadow-[0_0_50px_rgba(6,182,212,0.4)] flex flex-col items-center justify-center backdrop-blur-md"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          >
            <motion.span 
              className="text-cyan-400 text-3xl font-mono font-bold"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              {"</>"}
            </motion.span>
            <span className="text-[10px] text-cyan-500/60 uppercase tracking-widest font-mono mt-1">Tech</span>
          </motion.div>

          {/* Orbiting particles */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]"
              animate={{
                x: [
                  Math.cos((i * 60) * Math.PI / 180) * 140,
                  Math.cos((i * 60 + 120) * Math.PI / 180) * 140,
                  Math.cos((i * 60 + 240) * Math.PI / 180) * 140,
                  Math.cos((i * 60) * Math.PI / 180) * 140,
                ],
                y: [
                  Math.sin((i * 60) * Math.PI / 180) * 90,
                  Math.sin((i * 60 + 120) * Math.PI / 180) * 90,
                  Math.sin((i * 60 + 240) * Math.PI / 180) * 90,
                  Math.sin((i * 60) * Math.PI / 180) * 90,
                ]
              }}
              transition={{
                repeat: Infinity,
                duration: 10 + i * 2,
                ease: "linear"
              }}
            />
          ))}
        </div>

        {/* Right Column: Stacked Glassmorphic Skill Cards */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              className="bg-slate-900/40 backdrop-blur-md border border-cyan-500/10 hover:border-cyan-400/40 hover:shadow-[0_0_20px_rgba(6,182,212,0.15)] transition-all duration-300 rounded-2xl p-5 flex items-start gap-4 relative overflow-hidden group"
              whileHover={{ x: 6 }}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              {/* Glow effect on hover */}
              <div className="absolute -inset-px bg-gradient-to-r from-cyan-500/0 via-cyan-500/5 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none" />
              
              {/* Icon Container */}
              <div className={`p-3 rounded-xl border ${card.iconBg} flex items-center justify-center shrink-0`}>
                {card.icon}
              </div>

              {/* Text Container */}
              <div className="flex flex-col text-left">
                <h3 className="text-cyan-300 font-bold text-lg mb-1 group-hover:text-cyan-200 transition-colors duration-300">
                  {card.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {card.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </motion.section>
  );
}

export default About;