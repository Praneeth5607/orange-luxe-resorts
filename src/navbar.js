import { useState } from 'react';
import { Link } from 'react-router-dom';
import logo1 from "./assets/images/logo1.png";
import './navbar.css';

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className='navbar-container'>

            <div className='logo'>
                <Link to='/'>
                    <img src={logo1} alt='Logo' />
                </Link>
            </div>
            <div className={`navbar ${menuOpen ? 'active' : ''}`}>
                <nav>
                    <Link to='/' onClick={() => setMenuOpen(false)}>Home</Link>
                    <Link to='/about' onClick={() => setMenuOpen(false)}>About</Link>
                    <Link to='/gallery' onClick={() => setMenuOpen(false)}>Gallery</Link>
                    <Link to='/book' onClick={() => setMenuOpen(false)}>Book Now</Link>
                    <Link to='/login' onClick={() => setMenuOpen(false)}>Login</Link>
                </nav>
            </div>

            <div className='contact'>
                <Link to='/contact'>Contact Us</Link>
            </div>

             <button
                className='menu-toggle'
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label='Toggle navigation menu'
                aria-expanded={menuOpen}
            >
                <span></span>
                <span></span>
                <span></span>
            </button>

        </div>
    );
}

export default Navbar;
