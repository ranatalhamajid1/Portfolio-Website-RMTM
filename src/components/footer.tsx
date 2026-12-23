import Link from "next/link";
import { contactLinks, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-col gap-x-10 gap-y-4 py-10 md:flex-row md:items-center md:justify-between">
        <p>{site.fullName}, Pakistan</p>
        <ul className="-mx-2 flex flex-wrap">
          <li>
            <Link href="/blog" className="flex min-h-11 items-center px-2 hover:underline">
              Blog
            </Link>
          </li>
          {contactLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="flex min-h-11 items-center px-2 hover:underline">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
