"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { mainLinks, navItems } from "@/constants";

interface NavbarLinksTypes {
  href: string;
  label: string;
}

const NavbarLink = ({ href, label }: NavbarLinksTypes) => {
  return (
    <li className="hover:line-through social-links">
      <a href={href} target="_blank" rel="noreferrer">
        {label}
      </a>
    </li>
  );
};

const Navbar = () => {
  const pathname = usePathname();

  return (
    <nav aria-label="Site" className="navbar p-5 md:py-10 lg:py-5">
      <ul className="flex flex-wrap lg:flex-nowrap text-xs gap-x-5 gap-y-3 md:gap-x-10 lg:gap-8 max-w-[1400px] lg:scale-y-[-1] justify-start lg:items-start lg:scale-x-[-1] mx-auto lg:[writing-mode:vertical-rl] lg:flex-row-reverse lg:h-[calc(100dvh-50px)] lg:sticky lg:top-5">
        <li className="home-link">
          <Link href="/" className="uppercase hover:line-through">
            Home
          </Link>
        </li>

        {mainLinks.map(({ href, label }) => (
          <li key={href} className="page-link">
            <Link
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className="uppercase hover:line-through aria-[current=page]:underline underline-offset-4"
            >
              {label}
            </Link>
          </li>
        ))}

        {navItems.map((item) => (
          <NavbarLink key={item.href} href={item.href} label={item.label} />
        ))}
        <li className="ml-auto lg:absolute top-0">
          &#169;{new Date().getFullYear()}
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
