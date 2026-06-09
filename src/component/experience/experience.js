import { useState, useRef  } from "react";
import './experience.css';
import { FiChevronDown, FiChevronLeft, FiChevronRight } from "react-icons/fi";

const experiences = [
  {
    id: 1,
    role: "Full Stack Developer Intern",
    company: "Vectorium Labs",
    period: "2026 / 02 – present",
    bullets: [
      "Currently working as a full-stack developer intern, contributing to both frontend and backend development of web applications, including an AI-based system. Responsible for building user interfaces, developing APIs, and supporting system integration.",
    ],
    projects: [
      {
        id: "1",
        proname: "Involvement in projects",
        bullets: [
          "Contributing to the development of a scalable AI-based full-stack web application, implementing frontend interfaces and integrating backend APIs"
        ],
        tags: ["React", "NextJs", "NodeJs", "TailwindCss", "Supabase", "AWS"],
      },
    ],
  },
  {
    id: 2,
    role: "Software Engineer Intern",
    company: "Syntax Erruer",
    period: "2024 / 04 – 2025 / 01",
    bullets: [
      "Built full-stack applications for web and mobile, working on both frontend and backend. Handled coding, testing, and debugging while collaborating with teams and contributing across the development lifecycle, gaining experience with modern tools and practices.",
    ],
    projects: [
      {
        id: "1",
        proname: "File Submission and Delivery System",
        bullets: [
          "Developed a web-based File Submission and Delivery System for clients and administrators",
          "Implemented secure user authentication (login & registration) with access control",
          "Built features for file upload, download, and document management",
          "Enabled status tracking to monitor file processing and delivery workflows",
          "Integrated print functionality for document handling and output",
          "Designed a structured architecture to ensure scalability, maintainability, and efficient data handling",
          "Improved client–admin interaction workflows for reliable and streamlined communication",
        ],
        tags: ["React", "Redux", "NodeJs", "TypeScript", "TailwindCss", "PostgreSql", "Docker", "Prisma ORM", "REST API"],
      },
      {
        id: "2",
        proname: "Point of Sale (POS) System",
        bullets: [
          "Developed a Point-of-Sale (POS) system with core features including product management, customer management, and order processing",
          "Implemented secure user authentication (login & registration) with proper validation",
          "Built and optimized CRUD operations for efficient data handling and system performance",
          "Designed a layered architecture to ensure scalability, maintainability, and clean code separation",
          "Streamlined sales workflows to improve transaction efficiency and usability"
        ],
        tags: ["React", "Redux", "NodeJs", "TypeScript", "MySql", "Docker", "Prisma ORM", "REST API"],
      },
    ],
  },
  {
    id: 3,
    role: "Computer trainee",
    company: "Land Commissioner Office",
    period: "2019 / 01 – 2019 / 07",
    bullets: [
      "Worked as a Computer Trainee, gaining practical experience with Microsoft Office applications and basic administrative tasks. Developed foundational skills in document creation, data handling, and presentation preparation while supporting day-to-day office work.",
    ],
    projects: [
      {
        id: "1",
        proname: "Involvement in work",
        bullets: [
          "Prepared and formatted documents, including letter typing using Microsoft Word",
          "Created and managed spreadsheets in Excel, performing data entry and basic organization tasks",
          "Worked with Microsoft Access for basic database entry and management",
          "Designed simple presentations using Microsoft PowerPoint"
        ],
        tags: ["Word", "Excel", "Access", "Powerpoint"],
      },
    ],
  },
];

const Experience  = () => {

  const [openId, setOpenId] = useState(null);
  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <div className="experience-outer">
      <div className="experience-inner">
        <h2 className="experience-heading">Experience</h2>

        {experiences.map((exp) => {
          const isOpen = openId === exp.id;
          return (
            <div className="experience-card" key={exp.id}>
              <div className="card-top" onClick={() => toggle(exp.id)}>
                <div>
                  <h3>{exp.role}</h3>
                  <h5>{exp.company}</h5>
                </div>
                <div className="card-top-both">
                  <span>{exp.period}</span>
                  <FiChevronDown className={`chevron ${isOpen ? "chevron-open" : ""}`} />
                </div>
              </div>

              <div className={`card-bottom ${isOpen ? "card-bottom-open" : ""}`}>
                <div className="card-bottom-inner">
                  {exp.bullets.map((b, i) => (
                    <span key={i}>{b}</span>
                  ))}
                  <ProjectSlider projects={exp.projects} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  )
}

const ProjectSlider = ({ projects }) => {
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef(null);

  const prev = () => setCurrent((p) => (p === 0 ? projects.length - 1 : p - 1));
  const next = () => setCurrent((p) => (p === projects.length - 1 ? 0 : p + 1));

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 40) next();
    if (diff < -40) prev();
    touchStartX.current = null;
  };

  const pro = projects[current];

  return (
    <div
      className="project-slider"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Header */}
      <div className="slider-header">
        <p className="slider-title">Projects</p>
        <div className="slider-controls">
          <button onClick={prev} className="slider-btn"><FiChevronLeft /></button>
          <span className="slider-count">{current + 1} / {projects.length}</span>
          <button onClick={next} className="slider-btn"><FiChevronRight /></button>
        </div>
      </div>

      {/* Project card */}
      <div className="experience-project-card">
        <h4 className="project-name">{pro.proname}</h4>
        <ul className="project-bullets">
          {pro.bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
        <div className="bottom-lang">
          {pro.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>

      {/* Dots */}
      <div className="experience-slider-dots">
        {projects.map((_, i) => (
          <span
            key={i}
            className={`experience-dot ${i === current ? "dot-active" : ""}`}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>
    </div>
  );
};

export default Experience;