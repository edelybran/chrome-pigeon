"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { label: "city", href: "/city" },
  { label: "creatures", href: "/creatures" },
  { label: "about", href: "/about" },
  { label: "contact", href: "/contact" },
];

export function NavTabs() {
  const pathname = usePathname();

  return (
    <nav>
      <ul className="flex flex-row flex-wrap justify-center gap-4 text-center md:flex-col md:justify-start md:text-right">
        {tabs.map((tab) => {
          const isActive =
            pathname === tab.href || pathname.startsWith(tab.href + "/");

          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                className={`block text-sm tracking-[0.22em] transition-opacity ${
                  isActive
                    ? "opacity-100"
                    : "opacity-60 hover:opacity-100"
                }`}
              >
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
