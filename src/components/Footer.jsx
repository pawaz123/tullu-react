import { useState } from 'react';
import { FooterLotus } from './LotusIcons';

export default function Footer({ onSubscribe }) {
    const [email, setEmail] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email) {
            onSubscribe('Welcome to the Tullu ritual ✦');
            setEmail('');
        }
    };

    return (
        <footer className="footer" id="contact">
            <div className="footer-inner">
                <div className="footer-brand">
                    <div className="footer-logo">
                        <FooterLotus />
                        <span className="footer-brand-name">tullu</span>
                    </div>
                    <p className="footer-tagline">Where Nature Meets Luxury</p>
                    <div className="footer-socials">
                        <a href="#" className="social-link" id="igLink" aria-label="Instagram">📸</a>
                        <a href="#" className="social-link" id="fbLink" aria-label="Facebook">💙</a>
                        <a href="#" className="social-link" id="ytLink" aria-label="YouTube">▶️</a>
                    </div>
                </div>

                <div className="footer-links">
                    <div className="footer-col">
                        <h4>Shop</h4>
                        <a href="#">Face Care</a>
                        <a href="#">Body Rituals</a>
                        <a href="#">Wellness</a>
                        <a href="#">Gift Sets</a>
                    </div>
                    <div className="footer-col">
                        <h4>About</h4>
                        <a href="#">Our Story</a>
                        <a href="#">Ingredients</a>
                        <a href="#">Sustainability</a>
                        <a href="#">Blog</a>
                    </div>
                    <div className="footer-col">
                        <h4>Help</h4>
                        <a href="#">FAQ</a>
                        <a href="#">Shipping</a>
                        <a href="#">Returns</a>
                        <a href="#">Contact Us</a>
                    </div>
                </div>

                <div className="footer-newsletter">
                    <h4>Join the Ritual</h4>
                    <p>Get wellness tips, exclusive offers &amp; early access to new launches.</p>
                    <form className="newsletter-form" id="newsletterForm" onSubmit={handleSubmit}>
                        <input
                            type="email"
                            placeholder="your@email.com"
                            id="emailInput"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <button type="submit" id="subscribeBtn">✦</button>
                    </form>
                    <p className="newsletter-note">No spam. Unsubscribe anytime.</p>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© 2026 Tullu. All rights reserved. Made with 🪷 in India.</p>
                <div className="footer-bottom-links">
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
}
