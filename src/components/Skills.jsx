import { useState } from "react";
import { motion } from "framer-motion";
import { 
  SiPython, SiCplusplus, SiTailwindcss, 
  SiExpress, SiSpringboot, SiFastapi, 
  SiMongodb, SiFirebase, SiPostman, SiAndroidstudio, SiMysql
} from "react-icons/si";
import { 
  FaBrain, FaNetworkWired, FaDatabase, FaJava, FaJs, 
  FaHtml5, FaCss3Alt, FaReact, FaBootstrap, FaNodeJs, 
  FaPhp, FaGitAlt, FaGithub, FaCode 
} from "react-icons/fa";

const skillCategories = [
  {
    title: "Languages",
    skills: ["Java", "Python", "C++", "JavaScript", "SQL"]
  },
  {
    title: "Frontend",
    skills: ["HTML5", "CSS3", "React.js", "Tailwind CSS", "Bootstrap"]
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "Spring Boot", "PHP", "FastAPI"]
  },
  {
    title: "Databases",
    skills: ["MySQL", "MongoDB", "Firebase"]
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "VS Code", "Postman", "Android Studio"]
  },
  {
    title: "AI & ML",
    skills: ["CNN", "Multimodal AI", "Generative AI", "Prompt Engineering"]
  }
];

const getSkillIcon = (skillName) => {
  const iconSizeClass = "text-base shrink-0";
  switch (skillName) {
    case "Java": return <FaJava className={`${iconSizeClass} text-red-500`} />;
    case "Python": return <SiPython className={`${iconSizeClass} text-yellow-400`} />;
    case "C++": return <SiCplusplus className={`${iconSizeClass} text-blue-600`} />;
    case "JavaScript": return <FaJs className={`${iconSizeClass} text-yellow-300`} />;
    case "SQL": return <FaDatabase className={`${iconSizeClass} text-blue-400`} />;
    case "HTML5": return <FaHtml5 className={`${iconSizeClass} text-orange-500`} />;
    case "CSS3": return <FaCss3Alt className={`${iconSizeClass} text-blue-500`} />;
    case "React.js": return <FaReact className={`${iconSizeClass} text-cyan-400`} />;
    case "Tailwind CSS": return <SiTailwindcss className={`${iconSizeClass} text-cyan-300`} />;
    case "Bootstrap": return <FaBootstrap className={`${iconSizeClass} text-purple-600`} />;
    case "Node.js": return <FaNodeJs className={`${iconSizeClass} text-green-500`} />;
    case "Express.js": return <SiExpress className={`${iconSizeClass} text-gray-400`} />;
    case "Spring Boot": return <SiSpringboot className={`${iconSizeClass} text-green-600`} />;
    case "PHP": return <FaPhp className={`${iconSizeClass} text-indigo-400`} />;
    case "FastAPI": return <SiFastapi className={`${iconSizeClass} text-emerald-500`} />;
    case "MySQL": return <SiMysql className={`${iconSizeClass} text-blue-500`} />;
    case "MongoDB": return <SiMongodb className={`${iconSizeClass} text-green-400`} />;
    case "Firebase": return <SiFirebase className={`${iconSizeClass} text-amber-500`} />;
    case "Git": return <FaGitAlt className={`${iconSizeClass} text-orange-600`} />;
    case "GitHub": return <FaGithub className={`${iconSizeClass} text-white`} />;
    case "VS Code": return <FaCode className={`${iconSizeClass} text-blue-500`} />;
    case "Postman": return <SiPostman className={`${iconSizeClass} text-orange-500`} />;
    case "Android Studio": return <SiAndroidstudio className={`${iconSizeClass} text-green-400`} />;
    case "CNN": return <FaBrain className={`${iconSizeClass} text-pink-400`} />;
    case "Multimodal AI": return <FaNetworkWired className={`${iconSizeClass} text-cyan-400`} />;
    case "Generative AI": return <FaBrain className={`${iconSizeClass} text-indigo-400`} />;
    case "Prompt Engineering": return <FaBrain className={`${iconSizeClass} text-purple-400`} />;
    default: return null;
  }
};

function SkillCard({ category, index }) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  return (
    <motion.div
      key={index}
      className="bg-slate-900/40 backdrop-blur-md border border-cyan-500/10 hover:border-cyan-400/40 p-6 rounded-2xl shadow-lg transition-colors duration-300 relative overflow-hidden group"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      {/* Mouse Glow Background Effect */}
      {isHovered && (
        <div
          className="absolute pointer-events-none rounded-full w-56 h-56 bg-cyan-500/5 blur-[50px] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300"
          style={{
            left: coords.x,
            top: coords.y
          }}
        />
      )}

      {/* Glow card border accent on hover */}
      <div className="absolute -inset-px bg-gradient-to-r from-cyan-500/0 via-cyan-500/5 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none" />

      <h2 className="text-2xl font-bold text-cyan-300 mb-5 relative z-10">
        {category.title}
      </h2>

      <div className="flex flex-wrap gap-3 relative z-10">
        {category.skills.map((skill, sIndex) => (
          <motion.span
            key={sIndex}
            className="flex items-center gap-2 bg-slate-800/80 border border-slate-700/60 text-gray-200 px-3 py-2 rounded-full text-sm hover:text-cyan-300 hover:border-cyan-400/30 transition-all duration-200 cursor-default"
            whileHover={{ scale: 1.08, boxShadow: "0 0 12px rgba(34,211,238,0.25)" }}
          >
            {getSkillIcon(skill)}
            <span>{skill}</span>
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}

function Skills() {
  return (
    <motion.section
      id="skills"
      className="py-24 px-8 max-w-6xl mx-auto relative overflow-hidden"
      initial={{opacity:0,y:50}}
      whileInView={{opacity:1,y:0}}
      transition={{duration:0.8}}
      viewport={{once:true}}
    >
      {/* Decorative Rotating Wireframe Circle */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/3 w-64 h-64 rounded-full border border-cyan-500/5 pointer-events-none" />
      <motion.div
        className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/3 w-56 h-56 rounded-full border border-dashed border-cyan-400/5 pointer-events-none"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
      />

      {/* Decorative Floating Code Brackets */}
      <motion.div
        className="absolute right-6 top-12 text-cyan-500/5 text-8xl font-mono select-none pointer-events-none hidden md:block"
        animate={{ y: [0, -12, 0], rotate: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
      >
        {"{...}"}
      </motion.div>

      <h1 className="text-4xl font-bold text-cyan-400 text-center mb-12 relative z-10">
        Skills
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
        {skillCategories.map((category, index) => (
          <SkillCard key={index} category={category} index={index} />
        ))}
      </div>
    </motion.section>
  );
}

export default Skills;