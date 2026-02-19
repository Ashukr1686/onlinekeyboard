export function Logo() {
  return (
    <svg
      className="h-10 w-10 md:h-12 md:w-12"
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Ultimate Keyboard Logo"
    >
      <defs>
        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(var(--primary))" />
          <stop offset="100%" stopColor="hsl(var(--accent))" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="20" fill="url(#grad1)" className="transition-all duration-300" />
      <path
        d="M25,65 L25,40 C25,35 30,35 32.5,35 C35,35 40,35 40,40 L40,65 M52.5,65 L52.5,35 M52.5,50 L75,35 M52.5,50 L75,65"
        stroke="hsl(var(--primary-foreground))"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
