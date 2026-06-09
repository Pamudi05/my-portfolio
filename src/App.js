import "./App.css";
import NavBar from "./component/navbar/navBar.js";
import Home from "./component/home/home.js";
import About from "./component/about/about.js";
import Experience from "./component/experience/experience.js";
import Skills from "./component/skills/skills.js";
import Project from "./component/project/project.js";
import Contact from "./component/contact/contact.js";
import { useRef } from "react";
import { FaGithub } from "react-icons/fa";
import { GrLinkedin } from "react-icons/gr";
import { MdEmail } from "react-icons/md";

function App() {
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const skillsRef = useRef(null);
  const experienceRef = useRef(null);
  const projectRef = useRef(null);
  const contactRef = useRef(null);

  const scrollTo = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  const sections = {
    HOME: homeRef,
    ABOUT: aboutRef,
    SKILLS: skillsRef,
    EXPERIENCE: experienceRef,
    PROJECT: projectRef,
    CONTACT: contactRef,
  };

  return (
    <div className="portfolio-outer">
      <div className="top">
        <NavBar onNavigate={(section) => scrollTo(sections[section])} />
      </div>
      <div className="middle">
        <div ref={homeRef} className="section">
          <Home
            scrollToProjects={() => scrollTo(projectRef)}
            scrollToContact={() => scrollTo(contactRef)}
          />
        </div>
        <div ref={aboutRef} className="section">
          <About />
        </div>
        <div ref={skillsRef} className="section">
          <Skills />
        </div>
        <div ref={experienceRef} className="section">
          <Experience />
        </div>
        <div ref={projectRef} className="section">
          <Project />
        </div>
        <div ref={contactRef} className="section">
          <Contact />
        </div>
      </div>
      <div className="footer">
        <p>Pamudi Niwarthana - Copyright ©2026 All rights reserved</p>
        <div>
          <a href="mailto:pamudiniw05@gmail.com" target="_blank" rel="noreferrer" className="icon-link">
            <MdEmail />
          </a>
          <a href="https://github.com/Pamudi05" target="_blank" rel="noreferrer" className="icon-link">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/pamudi-niwarthna-155416225/" target="_blank" rel="noreferrer" className="icon-link">
            <GrLinkedin />
          </a>
        </div>
        
      </div>
    </div>
  );
}

export default App;
