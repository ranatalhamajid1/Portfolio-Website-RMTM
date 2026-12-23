import Link from "next/link";
import { availability, contactLinks, navigation, resume, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell grid-12 gap-y-12 pt-16 sm:pt-24">
        <p className="type-title col-span-12 max-w-[18em] lg:col-span-6">{availability}</p>
        <nav aria-label="Footer" className="col-span-6 sm:col-span-4 lg:col-span-3">
          <h2 className="font-semibold tracking-normal">Pages</h2>
          <ul className="mt-2">
            {navigation.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="link-row">
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a href={resume} className="link-row">
                Resume
              </a>
            </li>
          </ul>
        </nav>
        <div className="col-span-6 sm:col-span-4 lg:col-span-3">
          <h2 className="font-semibold tracking-normal">Elsewhere</h2>
          <ul className="mt-2">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="link-row">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="footer-name shell" aria-hidden="true">
        <span className="thin">Talha</span> <span className="solid">Majid</span>
      </p>
      <p className="shell pb-8">{site.fullName}, Pakistan</p>
    </footer>
  );
}
