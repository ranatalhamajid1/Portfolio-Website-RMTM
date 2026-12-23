import Link from "next/link";

type Props = { href: string; quiet?: boolean; className?: string; children: React.ReactNode };

/** A link that looks like two stacked sheets. */
export function ButtonLink({ href, quiet, className = "", children }: Props) {
  const classes = `btn ${quiet ? "btn--quiet" : ""} ${className}`;
  const face = <span className="btn-face">{children}</span>;
  return href.startsWith("/") && !href.endsWith(".pdf") ? (
    <Link href={href} className={classes}>
      {face}
    </Link>
  ) : (
    <a href={href} className={classes}>
      {face}
    </a>
  );
}
