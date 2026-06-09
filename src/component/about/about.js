import React from 'react';
import './about.css';
import c1 from '../../assets/higherdiploma.jpg';
import c2 from '../../assets/developersstack.png';
import c3 from '../../assets/NVQ4.jpg';
import c4 from '../../assets/NVQ3.jpg';
import c5 from '../../assets/ENVQ4.jpg';
import c6 from '../../assets/computer trainee.jpg';
import cvFile from '../../assets/Pamudi_Niwarthana_CV.pdf';

const certificates = [
  {
    id:"1",
    image: c1,
    title:"Higher Diploma in Information Technology",
    institute:"University of Colombo",
    year:"2024"
  },
  {
    id:"2",
    image: c2,
    title:"Diploma in Software Enginnering",
    institute:"Developers Stack Academy",
    year:"2024"
  },
  {
    id:"3",
    image: c3,
    title:"Information & Communication Technology Technician",
    institute:"Technical College",
    year:"2021"
  },
  {
    id:"4",
    image: c4,
    title:"Computer Application Assistant",
    institute:"Technical College",
    year:"2019"
  },
  {
    id:"5",
    image: c5,
    title:"Advancing Carrer Skiils (English Course)",
    institute:"Technical College",
    year:"2018"
  },
  {
    id:"6",
    image: c6,
    title:"Completed Computer Training Certification",
    institute:"Land Commissioner Office",
    year:"2019"
  },
]

const About  = () => {
  return (
    <div className='about-outer'>
      <h2>About</h2>
      <div className='about-inner'>
        <div className='about-inner-left ele'>
          <div className='about-circle'></div>
          <div className='about-cv'>
            <a href={cvFile} target="_blank" rel="noreferrer" className='cv-btn'>
              View CV
            </a>
          </div>
        </div>
        <div className='about-inner-right ele'>
          <p>
            Hi, I’m Pamudi Niwarthana, a dedicated Information Technology undergraduate with a strong passion for building scalable, efficient, and user-friendly applications.
          <br/>
          <br/>
            I am currently pursuing my degree in Information Technology, with a focus on full-stack development. 
            I enjoy turning ideas into real-world solutions and continuously improving my skills through hands-on projects and learning new technologies.
          </p>
          <h4>Education</h4>
          <p style={{paddingBottom: "7px"}}> →  Bachelor of Information and Technology (External) - University of Colombo - (Expected Graduation: [2027])
          </p>
          <p style={{paddingBottom: "7px"}}> →  Little Flower Convent - Bandarawela</p>
          <p> → Janadhipathi Vidyalaya - Debarawewa </p>

          <h4>Certificates</h4>
          <div className='certificate'>
            {certificates.map((certi) => (
              <div className='certi-outer-box' key={certi.id}>
                <div className='certi-inner-box-top'>
                  <img src={certi.image} alt='developersstack'></img>
                </div>
                <div className='certi-inner-box-bottom'>
                  <h5 style={{textAlign: "start"}}>{certi.title}</h5>
                  <p>{certi.institute}</p>
                  <span>{certi.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default About ;