import { useState, useEffect } from 'react';
import './home.css';

const Home  = ({ scrollToProjects, scrollToContact }) => {
  const titles = ['Full Stack Developer', 'Undergraduate Student', 'Solution Builder', 'Tech Learner'];
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % titles.length);
        setFade(true);
      }, 500);
    }, 2500);

    return () => clearInterval(interval);
  }, [titles.length]);

  return (
    <div className='home-outer'>
      <div className='home-hello'>👋 Hello. I am</div>
      <div className='home-name'>Pamudi Niwarthana</div>
      <div className={`home-title ${fade ? 'fade-in' : 'fade-out'}`}>
        {titles[index]}
      </div>
      <p className='home-bio'>
        Crafting elegant web experiences from front to back.
      </p>
      <div className='home-buttons'>
        <button className='btn-primary' onClick={scrollToProjects}>View Projects</button>
        <button className='btn-outline' onClick={scrollToContact}> Contact Me </button>
      </div>
    </div>
  )
}

export default Home ;