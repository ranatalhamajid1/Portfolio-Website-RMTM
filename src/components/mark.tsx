/** The logo: a T with a thin surface and a solid base. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M2 3h20v2.25H2z" />
      <path d="M7.25 8h9.5v13h-9.5z" />
    </svg>
  );
}
