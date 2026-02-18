import { useEffect, useRef, useState } from 'react';

export default function Hero({ onAddToCart }) {
    const [visible, setVisible] = useState(false);
    const particlesRef = useRef(null);

    useEffect(() => {
        // Hero entrance animation
        const timer = setTimeout(() => setVisible(true), 100);

        // Generate floating particles
        const container = particlesRef.current;
        if (container) {
            for (let i = 0; i < 28; i++) {
                const p = document.createElement('div');
                p.className = 'particle';
                const size = Math.random() * 4 + 2;
                p.style.cssText = `
          width: ${size}px;
          height: ${size}px;
          left: ${Math.random() * 100}%;
          top: ${Math.random() * 100}%;
          --dur: ${Math.random() * 4 + 3}s;
          --delay: ${Math.random() * 5}s;
        `;
                container.appendChild(p);
            }
        }

        return () => clearTimeout(timer);
    }, []);

    const handleNavClick = (e, href) => {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="hero" id="home">
            <div className="hero-bg-orbs">
                <div className="orb orb1"></div>
                <div className="orb orb2"></div>
                <div className="orb orb3"></div>
            </div>

            {/* Floating particles */}
            <div className="particles" ref={particlesRef}></div>

            <div className={`hero-content${visible ? ' visible' : ''}`}>
                {/* Lotus Image */}
                <div className="lotus-wrap" id="heroLotus">
                    <img src="/lotus.png" alt="Lotus Logo" className="lotus-img" />
                </div>

                <p className="hero-tagline">Where Nature Meets Luxury</p>
                <p className="hero-sub">Premium wellness &amp; beauty rituals crafted for your inner radiance</p>

                <div className="hero-actions">
                    <a href="#products" className="btn-primary" id="exploreBtn" onClick={(e) => handleNavClick(e, '#products')}>
                        Explore Collection
                    </a>
                    <a href="#ritual" className="btn-ghost" id="ritualBtn" onClick={(e) => handleNavClick(e, '#ritual')}>
                        Our Ritual
                    </a>
                </div>

                <div className="hero-scroll-hint">
                    <span>Scroll to discover</span>
                    <div className="scroll-line"></div>
                </div>
            </div>
        </section>
    );
}
