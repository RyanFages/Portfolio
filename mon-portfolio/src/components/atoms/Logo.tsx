interface LogoProps {
  className?: string; 
}

export default function Logo({ className = "w-8 h-8" }: LogoProps) {
  return (
    <svg 
      className={`transform transition-transform duration-300 hover:scale-105 ${className}`} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Logo Ryan Fages"
    >
      <g 
        stroke="currentColor" 
        strokeWidth="8" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      >
        <path d="M 24 80 V 20" />
        <path d="M 24 20 H 44 C 52 20 52 50 44 50 H 24" />
        <path d="M 34 50 L 49 80" />

        <path d="M 59 80 V 20" />
        <path d="M 59 20 H 79" />
        <path d="M 59 50 H 74" />
      </g>
    </svg>
  );
}