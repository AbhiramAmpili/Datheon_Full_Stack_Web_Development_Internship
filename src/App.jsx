
import {
  Download,
  FileText,
  GraduationCap,
  Award
} from "lucide-react";
import ProjectCard from "./components/ProjectCard";
import Preloader from "./components/Preloader";
import SectionScene from "./components/SectionScenes";
import SmoothScroll from "./components/SmoothScroll";
import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Mail
} from "lucide-react";
import Scene from "./components/Scene";
import Navbar from "./components/Navbar";



const projects = [
  {
    number: "01",
    title: "Immersive 3D Developer Portfolio",
    category: "CREATIVE DEVELOPMENT",

    description:
      "An immersive developer portfolio with cinematic 3D animations and interactive experiences.",

    details:
      "A responsive personal portfolio designed to showcase my technical skills, projects and creative development abilities using modern web technologies.",

    tech: [
      "React",
      "Three.js",
      "React Three Fiber",
      "Motion",
      "CSS"
    ],

    features: [
      "Interactive 3D environments",
      "Dark and light theme support",
      "Smooth scrolling navigation",
      "Responsive mobile-first interface",
      "Cinematic loading animations",
      "Interactive project previews"
    ],

image: "/projects/portfolio.png",

images: [
  "/projects/portfolio.png",
  "/projects/portfolio1.png",
  "/projects/portfolio3.png",
  "/projects/portfolio4.png"
],
    github: "https://github.com/AbhiramAmpili/Immersive-3D-Portfolio.git",
    demo: ""
  },

  {
    number: "02",
    title: "Full Stack E-Commerce Website",
    category: "FULL STACK DEVELOPMENT",

    description:
      "A responsive shopping application with product browsing, cart management and checkout.",

    details:
      "An e-commerce application built to explore full-stack development, API integration, shopping cart functionality and order management.",

    tech: [
      "React",
      "JavaScript",
      "Axios",
      "REST API",
      "CSS"
    ],

    features: [
      "Product catalogue",
      "Shopping cart management",
      "Delivery options",
      "Payment summary",
      "Order placement",
      "REST API integration"
    ],

  image: "/projects/ecommerce.png",

  images: [
    "/projects/ecommerce.png",
    "/projects/ecommerce1.png",
    "/projects/ecommerce2.png",
    "/projects/ecommerce3.png"
],
    github: "https://github.com/AbhiramAmpili/fullstack-ecommerce.git",
    demo: ""
  },



{
  number: "03",
  title: "SkillBarter System",
  category: "FULL STACK DEVELOPMENT",

  description:
    "A peer-to-peer skill exchange platform that enables users to share and learn skills without monetary transactions.",

  details:
    "SkillBarter is a cloud-based platform designed to connect individuals who want to exchange knowledge and skills. The platform encourages collaborative learning by allowing users to teach their expertise and learn from others without financial barriers. Developed as a team project.",

  tech: [],

  features: [
    "Peer-to-peer skill exchange",
    "Knowledge sharing",
    "Collaborative learning",
    "Non-monetary skill exchange",
    "Cloud-based platform"
  ],

  image: "/projects/skillbarter.png",

  images: [
    "/projects/skillbarter.png",
    "/projects/skillbarter1.png",
    "/projects/skillbarter2.png",
    "/projects/skillbarter3.png"
],
  github: "https://github.com/AbhiramAmpili/SkillBarter.git",
  demo: ""
}

];



const skills = [
  "JavaScript", "React", "Python", "Node.js",
  "Express.js", "MySQL", "HTML", "CSS",
  "Git", "REST APIs", "Three.js", "GSAP"
];

export default function App() {
  const [theme, setTheme] = useState("dark");

  const toggleTheme = () => {
    setTheme((current) =>
      current === "dark" ? "light" : "dark"
    );
  };

  return (
    <>
     <SmoothScroll />
    <main className={`portfolio ${theme}`}>
      
      <Preloader />
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <section className="hero" id="home">
        <Scene />

        <div className="hero-content">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="status-dot" />
            AVAILABLE FOR OPPORTUNITIES
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            Creative
            <br />
            <span>Developer.</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
          >
            I'm Abhiram — a developer who loves building
            digital experiences through technology,
            creativity and thoughtful design.
          </motion.p>

          
<div className="hero-buttons">
  <a href="#work" className="primary-btn">
    Explore my work <ArrowUpRight size={18} />
  </a>

  <a href="#contact" className="secondary-btn">
    Get in touch
  </a>
</div>

        </div>

        <div className="hero-bottom">
          <span>BASED IN HYDERABAD, INDIA</span>
          <a href="#about">
            SCROLL TO EXPLORE <ArrowDown size={14} />
          </a>
          <span>© 2026 ABHIRAM</span>
        </div>
      </section>

      
<section className="about section" id="about">
  <SectionScene type="about" />

  <div className="about-content">
    <p className="section-label">01 / ABOUT ME</p>

    <h2>
      Building digital experiences
      that combine <span>logic</span> and
      <span> creativity.</span>
    </h2>

    <p className="section-description">
      I'm a Computer Science and Engineering student
      interested in full-stack development, AI and
      interactive web experiences. I enjoy turning
      ideas into useful, beautifully designed products.
    </p>

    <div className="about-stats">
      <div>
        <h3>03+</h3>
        <span>Projects built</span>
      </div>

      <div>
        <h3>12+</h3>
        <span>Technologies explored</span>
      </div>
    </div>
  </div>
</section>


      
<section className="work section" id="work">
  <div className="section-heading">
    <p className="section-label">02 / SELECTED WORK</p>

    <h2>
      Things I've built<span>.</span>
    </h2>

    <p className="section-description">
      A collection of experiments, ideas and digital experiences.
    </p>
  </div>

  <div className="projects-grid-3d">
    {projects.map((project, index) => (
      <ProjectCard
        key={project.number}
        project={project}
        index={index}
      />
    ))}
  </div>
</section>


      
<section className="skills section" id="skills">
  <SectionScene type="skills" />

  <div className="skills-content">
    <p className="section-label">03 / MY TOOLKIT</p>

    <h2>
      Technologies I work with<span>.</span>
    </h2>

    <div className="skill-grid">
      {skills.map((skill, index) => (
        <motion.div
          className="skill-item"
          key={skill}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{
            rotateX: 8,
            rotateY: -8,
            z: 25,
            scale: 1.05
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.4,
            delay: index * 0.04
          }}
        >
          <span>0{index + 1}</span>
          {skill}
        </motion.div>
      ))}
    </div>
  </div>
</section>


      
<section className="contact section" id="contact">
  <SectionScene type="contact" />

  <div className="contact-content">
    <p className="section-label">05 / GET IN TOUCH</p>

    <h2>
      Have an idea?
      <br />
      <span>Let's build it.</span>
    </h2>

    <motion.a
      href="mailto:aabee1289@gmail.com"
      className="contact-link"
      whileHover={{ scale: 1.06, x: 8 }}
    >
      Let's talk <ArrowUpRight />
    </motion.a>

    <div className="social-links">
      <a href="https://github.com/AbhiramAmpili">
        GH GitHub
      </a>

      <a href="https://linkedin.com/in/abhiram-ampili">
        in LinkedIn
      </a>

      <a href="mailto:aabee1289@gmail.com">
        <Mail /> Email
      </a>
    </div>
  </div>
</section>

<section className="resume section" id="resume">
  <div className="section-heading">
    <p className="section-label">
      04 / RESUME & EDUCATION
    </p>

    <h2>
      My professional <span>journey.</span>
    </h2>

    <p className="section-description">
      Exploring technology, developing practical skills
      and building meaningful digital experiences.
    </p>
  </div>

  <div className="resume-grid">

    <motion.div
      className="resume-panel"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="resume-panel-heading">
        <GraduationCap size={28} />
        <h3>Education</h3>
      </div>

      <div className="education-timeline">

        <div className="education-item">
          <span>2023 — 2027</span>
          <h4>B.Tech in Computer Science</h4>
          <p>
            Malla Reddy College of Engineering
            and Technology
          </p>
        </div>

        <div className="education-item">
          <span>2020 — 2022</span>
          <h4>Intermediate — MPC</h4>
          <p>SR Junior College</p>
        </div>

        <div className="education-item">
          <span>2018 — 2020</span>
          <h4>Secondary Education</h4>
          <p>Panchashela High School</p>
        </div>

      </div>
    </motion.div>

    <motion.div
      className="resume-panel"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <div className="resume-panel-heading">
        <Award size={28} />
        <h3>Certifications</h3>
      </div>

      <div className="certification-list">
        <div>Cisco — Python</div>
        <div>Google — Crash Course on Python</div>
        <div>Deloitte — Technology Job Simulation</div>
        <div>Board Infinity — Generative AI in HR</div>
      </div>
    </motion.div>

  </div>

  <motion.div
    className="resume-download-panel"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
  >
    <div>
      <p className="section-label">CURRICULUM VITAE</p>

      <h3>Want to know more about me?</h3>

      <p>
        Explore my resume, technical skills,
        education and professional experience.
      </p>
    </div>

    <div className="resume-actions">
      <a
        href={`${import.meta.env.BASE_URL}resume.pdf`}
        target="_blank"
        rel="noopener noreferrer"
        className="secondary-btn"
      >
        <FileText size={18} />
        View Resume
      </a>

      <a
        href={`${import.meta.env.BASE_URL}resume.pdf`}
        download="Abhiram_Ampili_Resume.pdf"
        className="primary-btn"
      >
        <Download size={18} />
        Download CV
      </a>
    </div>
  </motion.div>
</section>




      <footer className="footer">
        <span>DESIGNED & DEVELOPED BY ABHIRAM</span>
        <span>MADE WITH CURIOSITY © 2026</span>
      </footer>
      
    </main>
    </>
  );
}
