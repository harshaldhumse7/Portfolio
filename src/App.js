// src/App.js
import { projects } from "./projectsData";
import React, { useState, useEffect } from "react";
import {
  FaSun,
  FaMoon,
  FaGithub,
  FaExternalLinkAlt,
  FaArrowUp,
  FaFileDownload,
} from "react-icons/fa";
import Loader from "./Loader";
import ContactForm from "./ContactForm";
import Scrollspy from "react-scrollspy";
import { Link as ScrollLink, animateScroll as scroll } from "react-scroll";
import { Typewriter } from "react-simple-typewriter";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timeout);
  }, []);

  const scrollToTop = () => scroll.scrollToTop();

  if (loading) return <Loader />;

  return (
    <div className="font-sans bg-[#f8fafc] dark:bg-gray-900 text-gray-800 dark:text-white transition-colors duration-300 scroll-smooth">
      {/* Navbar */}
      <nav className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50 flex justify-between items-center px-8 py-3">
        <h1 className="text-xl font-bold text-blue-700 dark:text-blue-400">
          Harshal Dhumse
        </h1>
        <div className="flex items-center gap-4">
          <Scrollspy
            items={["about", "skills", "projects", "resume", "contact"]}
            currentClassName="text-blue-500 font-semibold"
            className="flex items-center gap-4"
            offset={-100}
          >
            <ScrollLink to="about" smooth duration={500} className="cursor-pointer hover:text-blue-600 transition">About</ScrollLink>
            <ScrollLink to="skills" smooth duration={500} className="cursor-pointer hover:text-blue-600 transition">Skills</ScrollLink>
            <ScrollLink to="projects" smooth duration={500} className="cursor-pointer hover:text-blue-600 transition">Projects</ScrollLink>
            <ScrollLink to="resume" smooth duration={500} className="cursor-pointer hover:text-blue-600 transition">Resume</ScrollLink>
            <ScrollLink to="contact" smooth duration={500} className="cursor-pointer hover:text-blue-600 transition">Contact</ScrollLink>
          </Scrollspy>
          <a
            href="/Harshal_Resume.pdf"
            download
            className="flex items-center gap-2 bg-green-600 text-white px-4 py-1.5 rounded hover:bg-green-700 text-sm transition shadow-sm"
          >
            <FaFileDownload />
            Resume
          </a>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="text-xl ml-2"
            title="Toggle Dark Mode"
            aria-label="Toggle Dark Mode"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </div>
      </nav>

      {/* Hero */}
      <header className="text-center py-12 px-4 bg-gradient-to-b from-white to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <img
          src="/profile.png"
          alt="Profile of Harshal Dhumse"
          className="w-32 h-32 rounded-full mx-auto border-4 border-blue-500 shadow-md"
        />
        <h2 className="text-4xl font-bold mt-4 text-blue-700 dark:text-blue-400">
          Harshal Ganesh Dhumse
        </h2>
        <p className="mt-2 text-lg text-gray-600 dark:text-gray-300">
          <Typewriter
            words={[
              "Aspiring Front-End Developer",
              "React.js Enthusiast",
              "Creative Web Designer",
            ]}
            loop={0}
            cursor
            cursorStyle="_"
            typeSpeed={60}
            deleteSpeed={40}
            delaySpeed={1500}
          />
        </p>
      </header>

      {/* About */}
      <section id="about" className="p-8 max-w-4xl mx-auto animate-fade-up bg-white dark:bg-transparent rounded-lg shadow-sm my-6">
        <h3 className="text-2xl font-semibold mb-4 border-b pb-2">About Me</h3>
        <p className="text-lg leading-relaxed">
          I'm Harshal Ganesh Dhumse, passionate about turning creative ideas into interactive web experiences. With HTML, CSS, React, and Cloud Computing skills, I build responsive, user-focused UIs and explore scalable solutions.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="bg-white dark:bg-gray-800 p-8 my-6 shadow-md max-w-4xl mx-auto rounded-lg animate-fade-up">
        <h3 className="text-2xl font-semibold mb-4 border-b pb-2">Skills</h3>
        <ul className="grid grid-cols-2 md:grid-cols-3 gap-4 list-disc list-inside text-lg">
          <li className="hover:text-blue-700 transition">HTML & CSS</li>
          <li className="hover:text-blue-700 transition">React.js</li>
          <li className="hover:text-blue-700 transition">Cloud Computing</li>
          <li className="hover:text-blue-700 transition">Responsive UI</li>
          <li className="hover:text-blue-700 transition">Git & GitHub</li>
          <li className="hover:text-blue-700 transition">Tailwind CSS</li>
        </ul>
      </section>

      {/* Projects */}
      <section id="projects" className="p-8 max-w-4xl mx-auto animate-fade-up bg-[#f9fafb] dark:bg-transparent rounded-lg my-6">
        <h3 className="text-2xl font-semibold mb-4 border-b pb-2">Projects</h3>
        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="card-hover bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md transition-transform duration-300"
            >
              <h4 className="text-xl font-bold text-blue-700 dark:text-blue-300">{project.title}</h4>
              <p className="text-sm mt-2 text-gray-700 dark:text-gray-300">
                {project.description}
              </p>
              {project.techStack && (
                <div className="mt-3 flex flex-wrap gap-2 text-sm">
                  {project.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="tech-badge"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
              <div className="mt-4 flex gap-6 text-xl text-blue-600 dark:text-blue-400">
                <a
                  href={project.github}
                  aria-label={`GitHub link for ${project.title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-800 transition"
                >
                  <FaGithub />
                </a>
                <a
                  href={project.live}
                  aria-label={`Live link for ${project.title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-800 transition"
                >
                  <FaExternalLinkAlt />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Resume */}
      <section id="resume" className="p-8 max-w-4xl mx-auto text-center animate-fade-up bg-white dark:bg-gray-800 rounded-lg shadow-md my-6">
        <h3 className="text-2xl font-semibold mb-4 border-b pb-2">Resume</h3>
        <div className="space-y-4 mt-4">
          <a
            href="/Harshal_Resume.pdf"
            download
            className="inline-block px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
          >
            Download Resume
          </a>
          <br />
          <a
            href="/Harshal_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-2 border border-green-600 text-green-600 rounded hover:bg-green-100 dark:hover:bg-green-800 dark:hover:text-white transition"
          >
            View Resume in New Tab
          </a>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="p-8 max-w-4xl mx-auto animate-fade-up bg-white dark:bg-transparent rounded-lg shadow-sm my-6">
        <h3 className="text-2xl font-semibold mb-4 border-b pb-2">Contact</h3>
        <p className="text-lg">
          📧{" "}
          <a
            href="mailto:harshaldhumse@gmail.com"
            className="text-blue-600 hover:underline"
            aria-label="Email Harshal Dhumse"
          >
            harshaldhumse@gmail.com
          </a>
        </p>
        <p className="text-lg mt-2">
          🔗{" "}
          <a
            href="https://www.linkedin.com/in/harshal-dhumse-8b5828256"
            className="text-blue-600 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Harshal's LinkedIn Profile"
          >
            linkedin.com/in/harshal-dhumse-8b5828256
          </a>
        </p>
        <h4 className="text-xl font-bold mt-8 mb-2">Contact Me</h4>
        <ContactForm />
      </section>

      {/* Back to Top */}
      <button
        onClick={scrollToTop}
        title="Back to Top"
        aria-label="Scroll to Top"
        className="fixed bottom-6 right-6 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition"
      >
        <FaArrowUp />
      </button>

      {/* Footer */}
      <footer className="text-center text-sm text-gray-500 dark:text-gray-400 mt-8 pb-6">
        © 2025 Harshal Ganesh Dhumse. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
