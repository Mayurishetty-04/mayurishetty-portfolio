import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 mt-20">

      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-8 py-16 grid md:grid-cols-3 gap-12">

        {/* Left */}
        <div>
          <h2 className="text-3xl font-bold text-cyan-400 mb-5">
            Mayuri J Shetty
          </h2>

          <p className="text-gray-400 leading-8">
            Software Engineer • Full Stack Developer • AI Enthusiast
          </p>

          <p className="text-gray-500 mt-4">
            Building scalable applications and intelligent solutions with modern technologies.
          </p>

          {/* Availability */}
          <div className="flex items-center gap-3 mt-6">
            <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></div>

            <span className="text-gray-400">
              Open to internships and collaborations
            </span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-2xl font-semibold mb-6 text-white">
            Quick Links
          </h3>

          <div className="flex flex-col gap-4 text-gray-400">

            <a href="#about" className="hover:text-cyan-400 transition duration-300">
              About
            </a>

            <a href="#skills" className="hover:text-cyan-400 transition duration-300">
              Skills
            </a>

            <a href="#projects" className="hover:text-cyan-400 transition duration-300">
              Projects
            </a>

            <a href="#resume" className="hover:text-cyan-400 transition duration-300">
              Resume
            </a>

            <a href="#contact" className="hover:text-cyan-400 transition duration-300">
              Contact
            </a>

          </div>
        </div>

        {/* Connect */}
        <div>
          <h3 className="text-2xl font-semibold mb-6 text-white">
            Connect
          </h3>

          <div className="flex gap-5">

            {/* GitHub */}
            <a
              href="https://github.com/Mayurishetty-04"
              target="_blank"
              rel="noreferrer"
              className="w-14 h-14 bg-slate-900 border border-slate-700 rounded-2xl flex items-center justify-center text-2xl hover:border-cyan-400 hover:text-cyan-400 hover:scale-110 transition duration-300"
            >
              <FaGithub />
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/mayuri-j-shetty-9852462a2/"
              target="_blank"
              rel="noreferrer"
              className="w-14 h-14 bg-slate-900 border border-slate-700 rounded-2xl flex items-center justify-center text-2xl hover:border-cyan-400 hover:text-cyan-400 hover:scale-110 transition duration-300"
            >
              <FaLinkedin />
            </a>

            {/* Email */}
            <a
              href="mailto:yourmail@gmail.com"
              className="w-14 h-14 bg-slate-900 border border-slate-700 rounded-2xl flex items-center justify-center text-2xl hover:border-cyan-400 hover:text-cyan-400 hover:scale-110 transition duration-300"
            >
              <FaEnvelope />
            </a>

          </div>
        </div>

      </div>

      {/* Animated Divider */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>

      {/* Bottom */}
      <div className="max-w-7xl mx-auto px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6">

        <div className="text-center md:text-left">
          <p className="text-gray-400">
            Built with <span className="text-cyan-400">React</span> +{" "}
            <span className="text-cyan-400">Tailwind CSS</span>
          </p>

          <p className="text-gray-500 mt-2">
            Designed & Developed by{" "}
            <span className="text-cyan-400 font-semibold">
              Mayuri J Shetty
            </span>{" "}
            ❤️
          </p>

          <p className="text-gray-600 text-sm mt-2">
            © 2026 All Rights Reserved
          </p>
        </div>

        {/* Back To Top */}
        <a
          href="#home"
          className="w-14 h-14 rounded-full bg-cyan-500 text-black flex items-center justify-center text-xl hover:scale-110 hover:bg-cyan-400 transition duration-300 shadow-lg shadow-cyan-500/30"
        >
          <FaArrowUp />
        </a>

      </div>

    </footer>
  );
}

export default Footer;