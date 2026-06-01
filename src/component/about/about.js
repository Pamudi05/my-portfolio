import React from 'react';
import './about.css';

const about = () => {
  return (
    <div className='about-outer'>
      <h2>ABOUT</h2>
      <div className='about-inner'>
        <div className='about-inner-left ele'>
          <div className='about-circle'></div>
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
        </div>
      </div>
    </div>
  )
}

export default about