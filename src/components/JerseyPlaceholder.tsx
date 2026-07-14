interface JerseyProps {
  primaryColor?: string;
  secondaryColor?: string;
  accentColor?: string;
  className?: string;
  style?: React.CSSProperties;
}

export default function JerseyPlaceholder({
  primaryColor = '#A50044',
  secondaryColor = '#004D98',
  accentColor = '#FDB827',
  className = '',
  style = {},
}: JerseyProps) {
  return (
    <svg
      viewBox="0 0 300 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
    >
      {/* Shadow */}
      <ellipse cx="150" cy="350" rx="100" ry="8" fill="rgba(0,0,0,0.3)" />
      
      {/* Jersey body */}
      <path
        d="M90 80 L60 100 L40 95 L20 110 L30 160 L60 150 L60 320 L240 320 L240 150 L270 160 L280 110 L260 95 L240 100 L210 80 Z"
        fill={primaryColor}
        stroke="rgba(255,255,255,0.1)"
        strokeWidth="1"
      />
      
      {/* Secondary stripe pattern */}
      <path
        d="M120 80 L120 320 L180 320 L180 80 Z"
        fill={secondaryColor}
        opacity="0.9"
      />
      
      {/* Collar */}
      <path
        d="M110 80 L150 95 L190 80"
        fill="none"
        stroke={accentColor}
        strokeWidth="3"
        strokeLinecap="round"
      />
      
      {/* Collar V-neck */}
      <path
        d="M130 80 L150 100 L170 80"
        fill="rgba(0,0,0,0.3)"
      />
      
      {/* Left sleeve highlight */}
      <path
        d="M60 100 L90 80 L90 140 L60 150 Z"
        fill="rgba(255,255,255,0.05)"
      />
      
      {/* Right sleeve highlight */}
      <path
        d="M240 100 L210 80 L210 140 L240 150 Z"
        fill="rgba(255,255,255,0.05)"
      />
      
      {/* Sleeve band */}
      <path
        d="M60 140 L90 130 L90 140 L60 150 Z"
        fill={accentColor}
        opacity="0.8"
      />
      <path
        d="M240 140 L210 130 L210 140 L240 150 Z"
        fill={accentColor}
        opacity="0.8"
      />
      
      {/* Badge placeholder */}
      <circle cx="120" cy="140" r="18" fill="rgba(255,255,255,0.1)" stroke={accentColor} strokeWidth="1" />
      <text x="120" y="144" textAnchor="middle" fill={accentColor} fontSize="10" fontWeight="bold">HJ</text>
      
      {/* Sponsor area */}
      <rect x="120" y="180" width="60" height="20" rx="4" fill="rgba(255,255,255,0.08)" />
      
      {/* Bottom hem */}
      <path
        d="M60 315 L240 315 L240 320 L60 320 Z"
        fill={accentColor}
        opacity="0.6"
      />
      
      {/* Fabric texture lines */}
      <g opacity="0.03" stroke="white" strokeWidth="0.5">
        <line x1="80" y1="100" x2="80" y2="320" />
        <line x1="100" y1="85" x2="100" y2="320" />
        <line x1="140" y1="80" x2="140" y2="320" />
        <line x1="160" y1="80" x2="160" y2="320" />
        <line x1="200" y1="85" x2="200" y2="320" />
        <line x1="220" y1="100" x2="220" y2="320" />
      </g>
      
      {/* Light reflection */}
      <path
        d="M90 80 L120 80 L100 200 L80 200 Z"
        fill="rgba(255,255,255,0.04)"
      />
    </svg>
  );
}
