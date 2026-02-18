// Reusable Lotus SVG components

export function NavLotus() {
    return (
        <svg viewBox="0 0 60 50" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="nlg" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#b8c8ff" />
                    <stop offset="100%" stopColor="#d4a8ff" />
                </linearGradient>
            </defs>
            <ellipse cx="30" cy="28" rx="8" ry="18" fill="url(#nlg)" opacity="0.9" />
            <ellipse cx="14" cy="30" rx="7" ry="16" fill="url(#nlg)" opacity="0.75" transform="rotate(-30 14 30)" />
            <ellipse cx="46" cy="30" rx="7" ry="16" fill="url(#nlg)" opacity="0.75" transform="rotate(30 46 30)" />
            <ellipse cx="5" cy="36" rx="6" ry="13" fill="url(#nlg)" opacity="0.55" transform="rotate(-55 5 36)" />
            <ellipse cx="55" cy="36" rx="6" ry="13" fill="url(#nlg)" opacity="0.55" transform="rotate(55 55 36)" />
        </svg>
    );
}

export function AboutLotus() {
    return (
        <svg viewBox="0 0 120 100" fill="none">
            <defs>
                <linearGradient id="alg" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#b8c8ff" />
                    <stop offset="100%" stopColor="#d4a8ff" />
                </linearGradient>
            </defs>
            <ellipse cx="60" cy="55" rx="16" ry="40" fill="url(#alg)" opacity="0.9" />
            <ellipse cx="32" cy="62" rx="14" ry="34" fill="url(#alg)" opacity="0.75" transform="rotate(-28 32 62)" />
            <ellipse cx="88" cy="62" rx="14" ry="34" fill="url(#alg)" opacity="0.75" transform="rotate(28 88 62)" />
            <ellipse cx="10" cy="72" rx="12" ry="28" fill="url(#alg)" opacity="0.55" transform="rotate(-55 10 72)" />
            <ellipse cx="110" cy="72" rx="12" ry="28" fill="url(#alg)" opacity="0.55" transform="rotate(55 110 72)" />
            <circle cx="60" cy="32" r="2" fill="white" opacity="0.9" />
            <circle cx="52" cy="44" r="1.2" fill="white" opacity="0.7" />
            <circle cx="68" cy="42" r="1.2" fill="white" opacity="0.7" />
        </svg>
    );
}

export function CtaLotus() {
    return (
        <svg viewBox="0 0 80 65" fill="none">
            <defs>
                <linearGradient id="clg" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="white" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="white" stopOpacity="0.5" />
                </linearGradient>
            </defs>
            <ellipse cx="40" cy="35" rx="10" ry="26" fill="url(#clg)" />
            <ellipse cx="20" cy="40" rx="9" ry="22" fill="url(#clg)" opacity="0.75" transform="rotate(-28 20 40)" />
            <ellipse cx="60" cy="40" rx="9" ry="22" fill="url(#clg)" opacity="0.75" transform="rotate(28 60 40)" />
            <ellipse cx="5" cy="48" rx="8" ry="18" fill="url(#clg)" opacity="0.5" transform="rotate(-55 5 48)" />
            <ellipse cx="75" cy="48" rx="8" ry="18" fill="url(#clg)" opacity="0.5" transform="rotate(55 75 48)" />
        </svg>
    );
}

export function FooterLotus() {
    return (
        <svg viewBox="0 0 60 50" fill="none" width="40">
            <defs>
                <linearGradient id="flg" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#b8c8ff" />
                    <stop offset="100%" stopColor="#d4a8ff" />
                </linearGradient>
            </defs>
            <ellipse cx="30" cy="28" rx="8" ry="18" fill="url(#flg)" opacity="0.9" />
            <ellipse cx="14" cy="30" rx="7" ry="16" fill="url(#flg)" opacity="0.75" transform="rotate(-30 14 30)" />
            <ellipse cx="46" cy="30" rx="7" ry="16" fill="url(#flg)" opacity="0.75" transform="rotate(30 46 30)" />
            <ellipse cx="5" cy="36" rx="6" ry="13" fill="url(#flg)" opacity="0.55" transform="rotate(-55 5 36)" />
            <ellipse cx="55" cy="36" rx="6" ry="13" fill="url(#flg)" opacity="0.55" transform="rotate(55 55 36)" />
        </svg>
    );
}
