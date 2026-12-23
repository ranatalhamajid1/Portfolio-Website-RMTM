import {
  DOT,
  LEFT_BRACE,
  RIGHT_BRACE,
  SHACKLE,
  STROKE,
  VIEW,
} from "@/lib/padlock-geometry";

/** The logo: a closed padlock whose body is a pair of curly braces. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${VIEW.width} ${VIEW.height}`}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={STROKE}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={SHACKLE} />
      <path d={LEFT_BRACE} />
      <path d={RIGHT_BRACE} />
      <circle cx={DOT.x} cy={DOT.y} r={DOT.r} fill="currentColor" stroke="none" />
    </svg>
  );
}
