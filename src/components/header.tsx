"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Mark } from "@/components/mark";
import { ThemeToggle } from "@/components/theme";
import { contactLinks, navigation, resume } from "@/lib/site";

const isActive = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

export function Header() {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);

  // A new page, or a wider window, closes the menu.
  useEffect(() => menu.current?.close(), [pathname]);
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 64rem)");
    const close = () => menu.current?.close();
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  const brand = (
    <Link href="/" className="flex min-h-11 items-center gap-2.5 font-semibold tracking-tight">
      <Mark className="size-6" />
      Talha Majid
    </Link>
  );

  return (
    <header className="site-header">
      <div className="shell flex h-18 items-center justify-between">
        {brand}
        <div className="flex items-center gap-2 lg:gap-6">
          <nav aria-label="Main" className="max-lg:hidden">
            <ul className="flex items-center gap-7">
              {navigation.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="nav-link"
                    data-active={isActive(pathname, href)}
                    aria-current={pathname === href ? "page" : undefined}
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={resume} className="nav-resume">
                  Resume
                </a>
              </li>
            </ul>
          </nav>
          <ThemeToggle />
          <button
            type="button"
            className="-mr-3 min-h-11 px-3 font-semibold lg:hidden"
            aria-haspopup="dialog"
            onClick={() => menu.current?.showModal()}
          >
            Menu
          </button>
        </div>
      </div>

      <dialog ref={menu} className="menu" aria-label="Menu">
        <div className="shell flex min-h-full flex-col pb-8">
          <div className="flex h-18 shrink-0 items-center justify-between">
            {brand}
            <button
              type="button"
              className="-mr-3 min-h-11 px-3 font-semibold"
              onClick={() => menu.current?.close()}
            >
              Close
            </button>
          </div>
          <nav aria-label="Pages" className="mt-6">
            <ul>
              {[{ href: "/", label: "Home" }, ...navigation].map(({ href, label }, i) => (
                <li key={href} style={{ "--i": i } as React.CSSProperties}>
                  <Link
                    href={href}
                    style={{ fontWeight: 300 + i * 85 }}
                    aria-current={pathname === href ? "page" : undefined}
                    onClick={() => menu.current?.close()}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="mt-6">
            <a href={resume} className="btn">
              <span className="btn-face">Open my resume</span>
            </a>
          </p>
          <ul className="mt-auto flex flex-wrap gap-x-5 pt-8 text-ink-2">
            {contactLinks.map((link) => (
              <li key={link.label} className="border-0!">
                <a
                  href={link.href}
                  className="inline-flex! min-h-11 items-center py-0! text-base! tracking-normal!"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </header>
  );
}
