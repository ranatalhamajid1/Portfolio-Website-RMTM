"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mark } from "@/components/mark";

const nav = [
  { label: "Work", href: "/#work" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];

export function Header() {
  const home = usePathname() === "/";
  return (
    <header className={home ? "bg-mustard" : "border-b border-line"}>
      <div className="shell flex h-20 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex min-h-11 items-center gap-2.5 text-lg font-bold tracking-tight"
        >
          <Mark className="h-8 w-auto" />
          <span className="max-xs:sr-only">Talha Majid</span>
        </Link>
        <nav aria-label="Main">
          <ul className="flex gap-1 font-semibold sm:gap-4">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex min-h-11 items-center px-2 decoration-2 underline-offset-8 hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
