import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Contact() {
  return (
    <motion.section
      id="contact"
      className="min-h-screen px-6 py-24"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      {/* Heading */}
      <div className="text-center mb-20">
        <h1 className="text-5xl md:text-6xl font-bold text-cyan-400">
          Get In Touch
        </h1>

        <p className="text-gray-400 mt-6 max-w-3xl mx-auto text-lg">
          I'm always open to discussing opportunities, collaborations,
          innovative ideas, and exciting projects. Feel free to reach out!
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">

        {/* Left Side */}
        <div className="space-y-8">

          <div>
            <h2 className="text-4xl font-bold mb-5">
              Let's Build Something Amazing Together 🚀
            </h2>

            <p className="text-gray-400 leading-8">
              Whether it's discussing technology, collaborating on projects,
              or exploring opportunities, I'd love to connect and hear from you.
            </p>
          </div>

          {/* Email */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex items-center gap-5 hover:border-cyan-400 transition">
            <div className="bg-cyan-500 p-4 rounded-2xl text-2xl">
              <FaEnvelope />
            </div>

            <div>
              <p className="text-gray-400">Email</p>
              <p className="text-xl">mayurishetty@gmail.com</p>
            </div>
          </div>

          {/* GitHub */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex items-center gap-5 hover:border-cyan-400 transition">
            <div className="bg-slate-800 p-4 rounded-2xl text-2xl">
              <FaGithub />
            </div>

            <div>
              <p className="text-gray-400">GitHub</p>

              <a
                href="https://github.com/Mayurishetty-04"
                target="_blank"
                rel="noreferrer"
                className="text-xl hover:text-cyan-400"
              >
                github.com/Mayurishetty-04
              </a>
            </div>
          </div>

          {/* LinkedIn */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex items-center gap-5 hover:border-cyan-400 transition">
            <div className="bg-blue-500 p-4 rounded-2xl text-2xl">
              <FaLinkedin />
            </div>

            <div>
              <p className="text-gray-400">LinkedIn</p>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="text-xl hover:text-cyan-400"
              >
                Connect with me
              </a>
            </div>
          </div>

          {/* Location */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex items-center gap-5 hover:border-cyan-400 transition">
            <div className="bg-orange-500 p-4 rounded-2xl text-2xl">
              <FaMapMarkerAlt />
            </div>

            <div>
              <p className="text-gray-400">Location</p>
              <p className="text-xl">Bangalore, Karnataka, India</p>
            </div>
          </div>

          <div className="mt-8">
            <span className="text-green-400 text-lg">
              🟢 Open to internships and collaborations
            </span>
          </div>
        </div>

        {/* Right Side */}
        <div className="bg-slate-900/70 border border-cyan-400/20 rounded-3xl p-10 shadow-xl">

          <h2 className="text-4xl font-bold mb-10 text-cyan-400">
            Send a Message
          </h2>

          <form className="space-y-6">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-slate-800 rounded-xl p-4 outline-none border border-slate-700 focus:border-cyan-400"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full bg-slate-800 rounded-xl p-4 outline-none border border-slate-700 focus:border-cyan-400"
            />

            <input
              type="text"
              placeholder="Subject"
              className="w-full bg-slate-800 rounded-xl p-4 outline-none border border-slate-700 focus:border-cyan-400"
            />

            <textarea
              rows="6"
              placeholder="Your Message"
              className="w-full bg-slate-800 rounded-xl p-4 outline-none border border-slate-700 focus:border-cyan-400"
            ></textarea>

            <button
              className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-4 rounded-xl transition duration-300"
            >
              Send Message →
            </button>

            <p className="text-gray-500 text-center">
              Usually responds within 24 hours.
            </p>

          </form>
        </div>

      </div>
    </motion.section>
  );
}

export default Contact;