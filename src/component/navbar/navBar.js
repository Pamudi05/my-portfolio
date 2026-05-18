import './navBar.css';
import logo from '../../assets/PN-logo.png'
import menu from '../../assets/menu.png'
import { useState, useEffect } from 'react';

const NavBar = ({ onNavigate }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 0);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleClick = (section) => {
        onNavigate(section);
        setIsOpen(false); 
        setScrolled(true);
    };

    const navItems = ['HOME', 'ABOUT US', 'EXPERIENCE', 'PROJECT', 'CONTACT'];

    return (
        <div className={`nav-outer ${scrolled ? 'scrolled' : ''}`}>
            <div className='nav-left element'>
                <img src={logo} alt='logo'/>
            </div>
            <div className='nav-right element'>
                <ul>
                    {navItems.map((item) => (
                        <li key={item} onClick={() => handleClick(item)}>
                            {item}
                        </li>
                    ))}
                    {/* <li>HOME</li>
                    <li>ABOUT US</li>
                    <li>EXPERIENCE</li>
                    <li>PROJECT</li>
                    <li>CONTACT</li> */}
                </ul>
            </div>

            <div
                className={`menu ${isOpen ? 'open' : ''}`}
                onClick={() => setIsOpen(!isOpen)} 
            >
                <img src={menu} alt='menu' />
            </div>

            <div className={`mobile-menu ${isOpen ? 'active' : ''}`}>
                <ul>
                    {navItems.map((item) => (
                        <li key={item} onClick={() => handleClick(item)}>
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default NavBar;
