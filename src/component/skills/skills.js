import React, { useState } from 'react';
import './skills.css';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('Frontend');
  const skillsData = {
    Frontend: ['HTML', 'CSS', 'JavaScript', 'React'],
    Backend: ['Node.js', 'Express', 'Python'],
    Database: ['MySQL', 'MongoDB']
  };

  return (
    <div className='skill-outer'>
      <h2>Skills</h2>
      <div className='skill-inner'>
        <div className='skill-category'>
          <ul>
            {Object.keys(skillsData).map((category) => (
              <li
                key={category}
                onClick={() => setActiveCategory(category)}
                className={activeCategory === category ? 'active' : ''}
              >
                {category}
              </li>
            ))}
          </ul>
        </div>

         <div className='skill-display'>
          <ul>
            {skillsData[activeCategory].map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
         </div>
      </div>
    </div>
  )
}

export default Skills;
