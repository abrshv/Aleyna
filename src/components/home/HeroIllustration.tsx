/** Placeholder artwork used until a real showroom photo is set in src/config/business.ts (heroImage). */
export function HeroIllustration({ alt }: { alt: string }) {
  return (
    <svg viewBox="0 0 640 440" role="img" aria-label={alt} className="h-full w-full">
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#efe9e0" /><stop offset="1" stopColor="#e4dccf" /></linearGradient>
      </defs>
      <rect width="640" height="440" fill="url(#wall)" />
      <rect y="330" width="640" height="110" fill="#d9cfbf" />
      <rect x="170" y="40" width="300" height="130" fill="#8a6a4f" />
      <rect x="300" y="40" width="170" height="130" fill="#b38f6e" />
      {[185, 205, 225, 245, 265].map((x) => <rect key={x} x={x} y="48" width="8" height="114" fill="#6d5039" />)}
      <rect x="500" y="170" width="6" height="110" fill="#79583f" /><path d="M485 170l36 0-8-42h-20z" fill="#f4eee3" />
      <rect x="70" y="200" width="30" height="130" rx="3" fill="#79583f" opacity=".0" />
      <rect x="90" y="228" width="400" height="96" rx="14" fill="#b9b2a7" />
      <rect x="70" y="252" width="44" height="72" rx="12" fill="#a8a094" /><rect x="466" y="252" width="44" height="72" rx="12" fill="#a8a094" />
      <rect x="120" y="196" width="340" height="56" rx="14" fill="#c4bdb2" />
      <rect x="150" y="204" width="64" height="48" rx="8" fill="#7a4e3b" /><rect x="236" y="206" width="52" height="46" rx="8" fill="#a8a094" />
      <rect x="380" y="204" width="64" height="48" rx="8" fill="#7a4e3b" />
      <rect x="110" y="324" width="6" height="16" fill="#79583f" /><rect x="474" y="324" width="6" height="16" fill="#79583f" />
      <rect x="230" y="338" width="230" height="16" rx="4" fill="#5c3d2a" /><rect x="244" y="354" width="6" height="22" fill="#4a3022" /><rect x="440" y="354" width="6" height="22" fill="#4a3022" />
      <ellipse cx="345" cy="332" rx="95" ry="10" fill="#6d4a35" />
      <path d="M335 332c-8-14-6-26 0-30 6 4 8 16 0 30z" fill="#e9e2d6" /><path d="M342 306c4-18 16-30 26-34" stroke="#6b7a55" strokeWidth="2" fill="none" /><circle cx="368" cy="272" r="5" fill="#6b7a55" />
    </svg>
  );
}
