import { useState, useEffect } from 'react';
import { NavLotus } from './LotusIcons';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 40);

            // Active nav link detection
            const sections = document.querySelectorAll('section[id]');
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 120;
                if (window.scrollY >= sectionTop) current = section.getAttribute('id');
            });
            setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (e, href) => {
        e.preventDefault();
        setMenuOpen(false);
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    };

    const navLinks = [
        { href: '#about', label: 'About' },
        { href: '#products', label: 'Products' },
        { href: '#ritual', label: 'Ritual' },
        { href: '#contact', label: 'Contact' },
    ];

    return (
        <nav className={`nav${scrolled ? ' scrolled' : ''}`} id="navbar" style={{ position: 'relative' }}>
            <div className="nav-logo" onClick={(e) => handleNavClick(e, '#home')}>
                <div className="nav-lotus">
                    <NavLotus />
                </div>
                <span className="nav-brand">tullu</span>
            </div>

            <ul className="nav-links">
                {navLinks.map(link => (
                    <li key={link.href}>
                        <a
                            href={link.href}
                            className={activeSection === link.href.slice(1) ? 'active' : ''}
                            onClick={(e) => handleNavClick(e, link.href)}
                        >
                            {link.label}
                        </a>
                    </li>
                ))}
            </ul>

            <a href="#products" className="nav-cta" onClick={(e) => handleNavClick(e, '#products')}>
                Shop Now
            </a>

            <button
                className="nav-hamburger"
                id="hamburger"
                aria-label="Menu"
                onClick={() => setMenuOpen(!menuOpen)}
            >
                &#9776;
            </button>

            {/* Mobile Menu */}
            <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
                {navLinks.map(link => (
                    <a
                        key={link.href}
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link.href)}
                    >
                        {link.label}
                    </a>
                ))}
                <a href="#products" onClick={(e) => handleNavClick(e, '#products')} className="btn-primary" style={{ textAlign: 'center' }}>
                    Shop Now
                </a>
            </div>
        </nav>
    );
}
