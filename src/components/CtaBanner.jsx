import { CtaLotus } from './LotusIcons';

export default function CtaBanner() {
    const handleNavClick = (e, href) => {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="cta-section">
            <div className="cta-inner">
                <div className="cta-lotus">
                    <CtaLotus />
                </div>
                <h2 className="cta-title">
                    Begin your <em>Tullu</em> ritual today
                </h2>
                <p className="cta-sub">
                    Free shipping on orders above ₹999 · Complimentary gift wrap · 30-day returns
                </p>
                <a
                    href="#products"
                    className="btn-white"
                    id="ctaShopBtn"
                    onClick={(e) => handleNavClick(e, '#products')}
                >
                    Shop the Collection
                </a>
            </div>
        </section>
    );
}
