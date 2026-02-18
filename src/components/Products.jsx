import { useEffect, useRef } from 'react';

const products = [
    {
        id: 1,
        badge: 'Bestseller',
        badgeClass: '',
        c1: '#b8c8ff',
        c2: '#d4a8ff',
        icon: '🌸',
        category: 'Face Care',
        name: 'Lotus Bloom Serum',
        desc: 'Hydrating botanical serum with lotus extract & hyaluronic acid',
        price: '₹1,299',
    },
    {
        id: 2,
        badge: 'New',
        badgeClass: 'new',
        c1: '#a8d8ff',
        c2: '#c8a8ff',
        icon: '🫧',
        category: 'Body Ritual',
        name: 'Moonlit Body Oil',
        desc: 'Luxurious dry oil blend with jasmine, rose & vitamin E',
        price: '₹1,599',
    },
    {
        id: 3,
        badge: null,
        c1: '#d4a8ff',
        c2: '#ffb8d4',
        icon: '🌿',
        category: 'Wellness',
        name: 'Calm Ritual Mist',
        desc: 'Aromatherapy face & pillow mist with lavender & chamomile',
        price: '₹899',
    },
    {
        id: 4,
        badge: 'Limited',
        badgeClass: '',
        c1: '#c8f5e0',
        c2: '#b8c8ff',
        icon: '✨',
        category: 'Luxury Set',
        name: 'The Tullu Ritual Kit',
        desc: 'Complete 4-piece wellness ritual set — the perfect gift',
        price: '₹3,999',
    },
];

export default function Products({ onAddToCart }) {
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

    const handleAddToCart = (e, product) => {
        e.stopPropagation();
        // Button ripple
        const btn = e.currentTarget;
        btn.style.transform = 'scale(0.92)';
        setTimeout(() => (btn.style.transform = ''), 200);
        onAddToCart(`${product.name} added to bag ✦`);
    };

    return (
        <section className="products-section" id="products">
            <div className="container">
                <p className="section-eyebrow center">Our Collection</p>
                <h2 className="section-title center">
                    Rituals for Every <em>Radiance</em>
                </h2>
                <p className="section-sub center">
                    Each product is a ceremony. A moment of stillness in your day.
                </p>

                <div className="products-grid">
                    {products.map((product, i) => (
                        <div
                            className="product-card glass-card"
                            id={`prod${product.id}`}
                            key={product.id}
                            ref={el => cardsRef.current[i] = el}
                        >
                            {product.badge && (
                                <div className={`product-badge${product.badgeClass ? ` ${product.badgeClass}` : ''}`}>
                                    {product.badge}
                                </div>
                            )}
                            <div className="product-img-wrap">
                                <div
                                    className="product-img-placeholder"
                                    style={{ '--c1': product.c1, '--c2': product.c2 }}
                                >
                                    <div className="product-icon">{product.icon}</div>
                                </div>
                            </div>
                            <div className="product-info">
                                <p className="product-category">{product.category}</p>
                                <h3 className="product-name">{product.name}</h3>
                                <p className="product-desc">{product.desc}</p>
                                <div className="product-footer">
                                    <span className="product-price">{product.price}</span>
                                    <button
                                        className="btn-add"
                                        id={`addCart${product.id}`}
                                        onClick={(e) => handleAddToCart(e, product)}
                                    >
                                        Add to Bag
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
