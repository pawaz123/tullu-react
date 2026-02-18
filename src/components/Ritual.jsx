import { useEffect, useRef } from 'react';

const steps = [
    {
        id: 'step1',
        number: '01',
        icon: '🌿',
        title: 'Source',
        desc: 'We hand-select the finest botanicals from sustainable farms across India and beyond.',
    },
    {
        id: 'step2',
        number: '02',
        icon: '⚗️',
        title: 'Craft',
        desc: 'Small-batch formulations blending ancient Ayurvedic wisdom with modern science.',
    },
    {
        id: 'step3',
        number: '03',
        icon: '🪷',
        title: 'Bloom',
        desc: 'Experience the transformation — skin that glows, a spirit that radiates calm.',
    },
];

export default function Ritual() {
    const stepsRef = useRef([]);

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

        stepsRef.current.forEach(el => {
            if (el) {
                el.classList.add('reveal');
                observer.observe(el);
            }
        });

        return () => observer.disconnect();
    }, []);

    return (
        <section className="ritual-section" id="ritual">
            <div className="ritual-bg-orb"></div>
            <div className="container">
                <p className="section-eyebrow center">The Tullu Way</p>
                <h2 className="section-title center">
                    A <em>ritual</em>, not a routine
                </h2>

                <div className="ritual-steps">
                    {steps.map((step, i) => (
                        <>
                            <div
                                className="ritual-step"
                                id={step.id}
                                key={step.id}
                                ref={el => stepsRef.current[i] = el}
                            >
                                <div className="step-number">{step.number}</div>
                                <div className="step-icon">{step.icon}</div>
                                <h3 className="step-title">{step.title}</h3>
                                <p className="step-desc">{step.desc}</p>
                            </div>
                            {i < steps.length - 1 && (
                                <div className="ritual-connector" key={`conn-${i}`}></div>
                            )}
                        </>
                    ))}
                </div>
            </div>
        </section>
    );
}
