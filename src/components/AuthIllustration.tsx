export function AuthIllustration() {
  return (
    <svg viewBox="0 0 320 260" fill="none" xmlns="http://www.w3.org/2000/svg" role="presentation">
      <ellipse cx="160" cy="228" rx="104" ry="13" fill="#00000010" />

      <path
        d="M160 72 C 112 56, 62 61, 42 82 L 42 186 C 62 168, 112 165, 160 179 Z"
        fill="#FFFFFF"
        stroke="#1e2233"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M160 72 C 208 56, 258 61, 278 82 L 278 186 C 258 168, 208 165, 160 179 Z"
        fill="#FFFFFF"
        stroke="#1e2233"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <line x1="160" y1="72" x2="160" y2="179" stroke="#1e2233" strokeWidth="3" />

      <g stroke="#3d5afe" strokeWidth="4" strokeLinecap="round" opacity="0.55">
        <line x1="56" y1="100" x2="122" y2="100" />
        <line x1="56" y1="115" x2="112" y2="115" />
        <line x1="56" y1="130" x2="122" y2="130" />
        <line x1="56" y1="145" x2="98" y2="145" />
      </g>
      <g stroke="#f0672b" strokeWidth="4" strokeLinecap="round" opacity="0.55">
        <line x1="198" y1="100" x2="264" y2="100" />
        <line x1="208" y1="115" x2="264" y2="115" />
        <line x1="198" y1="130" x2="264" y2="130" />
        <line x1="222" y1="145" x2="264" y2="145" />
      </g>

      <g transform="translate(66,42) scale(0.85)">
        <path
          d="M0 -20 L5.9 -6.2 L20 -6.2 L9.3 2.4 L13.5 16 L0 8 L-13.5 16 L-9.3 2.4 L-20 -6.2 L-5.9 -6.2 Z"
          fill="#f0672b"
        />
      </g>
      <g transform="translate(254,38) scale(0.55)">
        <path
          d="M0 -20 L5.9 -6.2 L20 -6.2 L9.3 2.4 L13.5 16 L0 8 L-13.5 16 L-9.3 2.4 L-20 -6.2 L-5.9 -6.2 Z"
          fill="#3d5afe"
        />
      </g>

      <circle cx="234" cy="198" r="6" fill="#f0672b" />
      <circle cx="86" cy="202" r="5" fill="#3d5afe" />
      <circle cx="292" cy="130" r="4" fill="#1f8b57" />
      <circle cx="28" cy="140" r="4" fill="#6a3fbf" />
    </svg>
  );
}
