import { motion } from "framer-motion";

function Projects() {
  const projects = [
    {
      title: "Military Triage System",
      tech: "Python • CNN • React.js • Node.js • FastAPI • Multimodal AI",
      desc: "AI-powered emergency classification system that categorizes patients into Red, Yellow, Green and Black categories using image, audio, video and vital signs.",
      github: "https://github.com/Mayurishetty-04/military-triage-system-cnn"
    },
    {
      title: "GramHealth – AI Rural Healthcare System",
      tech: "React Native • Node.js • MongoDB • FastAPI",
      desc: "Offline-first healthcare application with AI symptom triage, drug recommendations and patient monitoring.",
      github: "https://github.com/Mayurishetty-04/React_Native-app"
    },
    {
      title: "VitalFlow Blood Bank Management System",
      tech: "PHP • HTML • CSS • JavaScript",
      desc: "Full-stack blood bank management system for managing donors, receivers, blood stock and donations.",
      github: "https://github.com/Mayurishetty-04/Vital_Flow"
    },
    {
      title: "AI Movie Recommendation System",
      tech: "React.js • AI • JavaScript",
      desc: "Personalized movie recommendation platform based on user preferences.",
      github: "https://github.com/Mayurishetty-04/movie-recommendation-system"
    },
    {
      title: "Unused Apps Detection Mobile App",
      tech: "Android • Kotlin",
      desc: "Mobile application that detects apps unused for more than 30 days to free storage and improve performance.",
      github: "https://github.com/Mayurishetty-04/UnusedApps"
    },
    {
      title: "Spring Boot User Management API",
      tech: "Java • Spring Boot • MySQL • REST API",
      desc: "RESTful backend application implementing CRUD operations with MySQL and Spring Data JPA.",
      github: "https://github.com/Mayurishetty-04/springboot-user-management-api"
    }
  ];

  return (
    <motion.section
      id="projects"
      className="py-24 px-8 relative overflow-hidden"
      initial={{opacity:0,y:50}}
      whileInView={{opacity:1,y:0}}
      transition={{duration:0.8}}
      viewport={{once:true}}
    >
      {/* Floating Background Spheres */}
      <motion.div
        className="absolute -right-20 top-1/4 w-96 h-96 rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none"
        animate={{ y: [0, 40, 0] }}
        transition={{ repeat: Infinity, duration: 15, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -left-20 bottom-1/4 w-80 h-80 rounded-full bg-blue-500/5 blur-[100px] pointer-events-none"
        animate={{ y: [0, -40, 0] }}
        transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
      />

      <h1 className="text-4xl font-bold text-cyan-400 text-center mb-12 relative z-10">
        Projects
      </h1>

      <div className="grid md:grid-cols-2 gap-8 relative z-10">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-slate-800 p-8 rounded-2xl shadow-lg hover:scale-105 transition duration-300"
          >
            <h2 className="text-2xl font-bold mb-3">
              {project.title}
            </h2>

            <p className="text-cyan-300 mb-3">
              {project.tech}
            </p>

            <p className="text-gray-400 mb-5">
              {project.desc}
            </p>

            <a
              href={project.github}
              target="_blank"
              className="bg-cyan-500 px-5 py-2 rounded-lg text-black font-semibold"
            >
              GitHub Repository
            </a>
          </div>
        ))}
      </div>
    </motion.section>
  );
}

export default Projects;