interface LogoProps {
  className?: string;
  showWordmark?: boolean;
  variant?: 'navy' | 'white';
}

export default function Logo({ className = '', showWordmark = true, variant = 'navy' }: LogoProps) {
  const text = variant === 'white' ? 'text-white' : 'text-navy-800';

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        src="/Minchi_Logo.png"
        alt=""
        width="32"
        height="32"
        className="h-8 w-8 shrink-0 object-contain"
        aria-hidden="true"
      />
      {showWordmark && (
        <span className={`font-display text-xl font-bold tracking-tightest ${text}`}>
          minchi
        </span>
      )}
    </span>
  );
}
