export default function AboutStrip() {
    const items = [
        { icon: '🌿', text: '100% Natural Ingredients' },
        { icon: '✨', text: 'Cruelty Free & Vegan' },
        { icon: '🪷', text: 'Luxury Spa Grade' },
        { icon: '💧', text: 'Dermatologist Tested' },
    ];

    return (
        <section className="about-strip" id="about">
            <div className="strip-inner">
                {items.map((item, i) => (
                    <>
                        <div className="strip-item" key={item.text}>
                            <span className="strip-icon">{item.icon}</span>
                            <span>{item.text}</span>
                        </div>
                        {i < items.length - 1 && <div className="strip-divider" key={`div-${i}`}></div>}
                    </>
                ))}
            </div>
        </section>
    );
}
