import { useState } from "react";
import './experience.css';
import { FiChevronDown } from "react-icons/fi";

const experiences = [
  {
    id: 1,
    role: "Full Stack Developer Intern",
    company: "Vectorium Labs",
    period: "2026 / 02 – present",
    bullets: [
      "Developed full-stack applications for both mobile and web platforms, covering frontend and backend functionalities.",
      "Designed, coded, tested, and debugged software applications focusing on quality and efficiency.",
      "Collaborated with cross-functional teams, participated in code reviews, and contributed to the full software development lifecycle.",
      "Gained hands-on experience in modern development practices and tools.",
    ],
    projects: [
      {
        id: "1",
        proname: "File Submission and Delivery System",
        bullets: [
          "Developed a Point-of-Sale (POS) system with core features including product management, customer management, and order processing",
          "Implemented secure user authentication (login & registration) with proper validation",
          "Built and optimized CRUD operations for efficient data handling and system performance",
          "Designed a layered architecture to ensure scalability, maintainability, and clean code separation",
          "Streamlined sales workflows to improve transaction efficiency and usability"
        ],
        tags: ["React", "NextJs", "NodeJs", "TailwindCss", "Supabase", "AWS"],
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
          "Developed a Point-of-Sale (POS) system with core features including product management, customer management, and order processing",
          "Implemented secure user authentication (login & registration) with proper validation",
          "Built and optimized CRUD operations for efficient data handling and system performance",
          "Designed a layered architecture to ensure scalability, maintainability, and clean code separation",
          "Streamlined sales workflows to improve transaction efficiency and usability"
        ],
        tags: ["React", "Redux", "NodeJs", "TypeScript", "TailwindCss", "MySql", "PostgreSql", "Docker", "Prisma ORM", "REST API"],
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
        tags: ["React", "Redux", "NodeJs", "TypeScript", "TailwindCss", "MySql", "PostgreSql", "Docker", "Prisma ORM", "REST API"],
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

                  <div className="card-pro">
                    <p>Projects</p>
                    {exp.projects.map((pro) => (
                      <div key={pro.id}>
                        <span>{pro.proname}</span>
                        <span>{pro.proname}</span>
                        {pro.bullets.map((b, i) => ( 
                          <span key={i}>{b}</span>
                        ))}

                        <div className="bottom-lang">
                          {pro.tags.map((tag) => (      // ✅ tags from pro, not exp
                                  <span key={tag}>{tag}</span>
                                ))}
                        </div>
                      </div>
                      
                    ))}

                    
                  </div>     
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  )
}

export default Experience;