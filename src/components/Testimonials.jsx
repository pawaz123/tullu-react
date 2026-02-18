import { useEffect, useRef } from 'react';

const testimonials = [
    {
        id: 'test1',
        text: '"The Lotus Bloom Serum completely transformed my skin. It feels like a spa treatment every morning. Tullu is pure magic."',
        avatarColor: '#b8c8ff',
        avatarLetter: 'P',
        name: 'Priya Sharma',
        location: 'Mumbai',
    },
    {
        id: 'test2',
        text: '"I gifted the Ritual Kit to my sister and she cried happy tears. The packaging, the scent, the quality — everything is just divine."',
        avatarColor: '#d4a8ff',
        avatarLetter: 'A',
        name: 'Ananya Reddy',
        location: 'Bangalore',
    },
    {
        id: 'test3',
        text: '"The Calm Ritual Mist is my evening non-negotiable. It smells like a dream and actually helps me unwind. Worth every rupee."',
        avatarColor: '#a8d8ff',
        avatarLetter: 'M',
        name: 'Meera Nair',
        location: 'Kochi',
    },
];

export default function Testimonials() {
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

    return (
        <section className="testimonials-section">
            <div className="container">
                <p className="section-eyebrow center">Loved By Many</p>
                <h2 className="section-title center">
                    What our <em>community</em> says
                </h2>

                <div className="testimonials-grid">
                    {testimonials.map((t, i) => (
                        <div
                            className="testimonial-card glass-card"
                            id={t.id}
                            key={t.id}
                            ref={el => cardsRef.current[i] = el}
                        >
                            <div className="stars">★★★★★</div>
                            <p className="testimonial-text">{t.text}</p>
                            <div className="testimonial-author">
                                <div
                                    className="author-avatar"
                                    style={{ '--ac': t.avatarColor }}
                                >
                                    {t.avatarLetter}
                                </div>
                                <div>
                                    <p className="author-name">{t.name}</p>
                                    <p className="author-loc">{t.location}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
