import { useEffect, useRef } from 'react';
import { AboutLotus } from './LotusIcons';

export default function About() {
    const cardsRef = useRef([]);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, i * 80);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        cardsRef.current.forEach(el => {
            if (el) {
                el.classList.add('reveal');
                observer.observe(el);
            }
        });

        return () => observer.disconnect();
    }, []);

    const handleNavClick = (e, href) => {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="about-section">
            <div className="container">
                <div className="about-grid">
                    <div className="about-visual">
                        <div className="about-card glass-card" ref={el => cardsRef.current[0] = el}>
                            <div className="about-lotus-mini">
                                <AboutLotus />
                            </div>
                            <p className="about-card-stat">12+</p>
                            <p className="about-card-label">Years of Expertise</p>
                        </div>
                        <div className="about-card glass-card about-card-2" ref={el => cardsRef.current[1] = el}>
                            <p className="about-card-stat">50K+</p>
                            <p className="about-card-label">Happy Souls</p>
                        </div>
                        <div className="about-card glass-card about-card-3" ref={el => cardsRef.current[2] = el}>
                            <p className="about-card-stat">100%</p>
                            <p className="about-card-label">Pure Botanicals</p>
                        </div>
                    </div>

                    <div className="about-text">
                        <p className="section-eyebrow">Our Story</p>
                        <h2 className="section-title">
                            Born from the <em>lotus</em>, crafted for you
                        </h2>
                        <p className="about-desc">
                            Tullu was born from a simple belief — that true beauty blooms from within. Inspired by the lotus flower, which rises pristine from still waters, we create wellness rituals that help you reconnect with your most radiant self.
                        </p>
                        <p className="about-desc">
                            Every formula is a love letter to nature — slow-crafted with ethically sourced botanicals, ancient Ayurvedic wisdom, and modern science.
                        </p>
                        <a href="#products" className="btn-primary" onClick={(e) => handleNavClick(e, '#products')}>
                            Discover Our Story
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
