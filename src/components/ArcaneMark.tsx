type ArcaneMarkProps = {
  className?: string;
};

export function ArcaneMark({ className }: ArcaneMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <path
        d="M32 4 37.5 26.5 60 32 37.5 37.5 32 60 26.5 37.5 4 32 26.5 26.5 32 4Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M32 18 35.2 28.8 46 32 35.2 35.2 32 46 28.8 35.2 18 32 28.8 28.8 32 18Z"
        fill="currentColor"
      />
      <circle cx="32" cy="32" r="3.2" className="fill-arcane" />
    </svg>
  );
}
