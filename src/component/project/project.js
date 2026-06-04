import { useState, useRef, useEffect } from 'react';
import './project.css';
import { FiEye } from "react-icons/fi";
import { MdOutlineModeComment } from "react-icons/md";
import { FaGithub } from "react-icons/fa";
import { GrLinkedin } from "react-icons/gr";
import { FiChevronLeft, FiChevronRight, FiX, FiSend } from "react-icons/fi";

const projects = [
  {
    id: "proj_1",
    name: "File Submission & Delivery System",
    description:
      "A full-stack platform for secure file submission, tracking, and delivery with role-based access and real-time status updates.",
    technologies: ["React", "NextJs", "NodeJs", "TailwindCss", "Supabase", "AWS"],
    github: "https://github.com/Pamudi05",
    linkedin: "https://www.linkedin.com/in/pamudi-niwarthna-155416225/",
    images: [
      "https://placehold.co/600x340/f1eaff/9929EA?text=Screenshot+1",
      "https://placehold.co/600x340/e8d9f7/512B81?text=Screenshot+2",
      "https://placehold.co/600x340/d4a8f7/4b1472?text=Screenshot+3",
    ],
  },
  {
    id: "proj_2",
    name: "Point of Sale (POS) System",
    description:
      "A feature-rich POS system with product management, customer management, order processing, and secure authentication.",
    technologies: ["React", "Redux", "NodeJs", "TypeScript", "TailwindCss", "MySql", "Docker", "Prisma ORM"],
    github: "https://github.com/Pamudi05",
    linkedin: "https://www.linkedin.com/in/pamudi-niwarthna-155416225/",
    images: [
      "https://placehold.co/600x340/f1eaff/9929EA?text=POS+View+1",
      "https://placehold.co/600x340/e8d9f7/512B81?text=POS+View+2",
    ],
  },
];

// ── localStorage ──────────────────────────────
const getViews = (id) => parseInt(localStorage.getItem(`views_${id}`) || "0");
const incViews = (id) => {
  const v = getViews(id) + 1;
  localStorage.setItem(`views_${id}`, v);
  return v;
};
const getComments = (id) => JSON.parse(localStorage.getItem(`comments_${id}`) || "[]");
const saveComments = (id, comments) =>
  localStorage.setItem(`comments_${id}`, JSON.stringify(comments));



const project = () => {
  return (
    <div className='project-outer'>
      <div className='project-inner'>
        <h2 className="experience-heading">Projects</h2>

        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}

      </div>
    </div>
  )
}

// ── Image Slider ─────────────────────────────────────────────────
const ImageSlider = ({ images, onInteract }) => {
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef(null);
 
  const go = (idx) => {
    setCurrent(idx);
    onInteract();
  };
  const prev = () => go(current === 0 ? images.length - 1 : current - 1);
  const next = () => go(current === images.length - 1 ? 0 : current + 1);
 
  const onTouchStart = (e) => (touchStartX.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 40) next();
    if (diff < -40) prev();
    touchStartX.current = null;
  };
 
  return (
    <div
      className="img-slider"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onClick={onInteract}
    >
      <img src={images[current]} alt={`screenshot-${current + 1}`} className="slider-img" />
 
      {images.length > 1 && (
        <>
          <button className="slider-arrow left" onClick={(e) => { e.stopPropagation(); prev(); }}>
            <FiChevronLeft />
          </button>
          <button className="slider-arrow right" onClick={(e) => { e.stopPropagation(); next(); }}>
            <FiChevronRight />
          </button>
 
          <div className="slider-dots">
            {images.map((_, i) => (
              <span
                key={i}
                className={`dot ${i === current ? "dot-active" : ""}`}
                onClick={(e) => { e.stopPropagation(); go(i); }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

// ── Comment Modal ────────────────────────────────────────────────
const CommentModal = ({ project, onClose }) => {
  const [comments, setComments] = useState(() => getComments(project.id));
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);
 
  const submit = () => {
    if (!text.trim()) return;
    const newComment = {
      id: Date.now(),
      name: name.trim() || "Anonymous",
      text: text.trim(),
      date: new Date().toLocaleDateString(),
    };
    const updated = [...comments, newComment];
    setComments(updated);
    saveComments(project.id, updated);
    setText("");
    setName("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2500);
  };
 
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Comments · {project.name}</h3>
          <button className="modal-close" onClick={onClose}><FiX /></button>
        </div>
 
        <div className="modal-comments">
          {comments.length === 0 ? (
            <p className="no-comments">No comments yet. Be the first!</p>
          ) : (
            comments.map((c) => (
              <div key={c.id} className="comment-item">
                <div className="comment-meta">
                  <span className="comment-name">{c.name}</span>
                  <span className="comment-date">{c.date}</span>
                </div>
                <p className="comment-text">{c.text}</p>
              </div>
            ))
          )}
        </div>
 
        <div className="modal-input">
          <input
            type="text"
            placeholder="Your name (optional)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="comment-name-input"
          />
          <div className="comment-row">
            <textarea
              placeholder="Leave a comment..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="comment-textarea"
              rows={3}
            />
            <button className="send-btn" onClick={submit}>
              <FiSend />
            </button>
          </div>
          {submitted && <p className="submitted-msg">✓ Comment submitted!</p>}
        </div>
      </div>
    </div>
  );
};

// ── Project Card ─────────────────────────────────────────────────
const ProjectCard = ({ project }) => {
  const [views, setViews] = useState(() => getViews(project.id));
  const [commentCount, setCommentCount] = useState(() => getComments(project.id).length);
  const [showModal, setShowModal] = useState(false);
 
  const handleInteract = () => {
    const v = incViews(project.id);
    setViews(v);
  };
 
  const openModal = () => {
    setShowModal(true);
    setCommentCount(getComments(project.id).length);
  };
 
  const closeModal = () => {
    setShowModal(false);
    setCommentCount(getComments(project.id).length);
  };
 
  return (
    <>
      <div className="project-card">
        {/* Left — image slider */}
        <div className="project-card-left">
          <ImageSlider images={project.images} onInteract={handleInteract} />
        </div>
 
        {/* Right — details */}
        <div className="project-card-right">
          <div>
            <h3 className="proj-name">{project.name}</h3>
            <p className="proj-desc">{project.description}</p>
            <div className="proj-tags">
              {project.technologies.map((t) => (
                <span key={t} className="proj-tag">{t}</span>
              ))}
            </div>
          </div>
 
          <div className="project-card-right-bottom">
            <div className="card-right-bottom-left">
              <span className="icon-stat" title="Views">
                <FiEye /> {views}
              </span>
              <span className="icon-stat clickable" title="Comments" onClick={openModal}>
                <MdOutlineModeComment /> {commentCount}
              </span>
            </div>
            <div className="card-right-bottom-right">
              <a href={project.github} target="_blank" rel="noreferrer" className="icon-link">
                <FaGithub />
              </a>
              <a href={project.linkedin} target="_blank" rel="noreferrer" className="icon-link">
                <GrLinkedin />
              </a>
            </div>
          </div>
        </div>
      </div>
 
      {showModal && <CommentModal project={project} onClose={closeModal} />}
    </>
  );
};

export default project