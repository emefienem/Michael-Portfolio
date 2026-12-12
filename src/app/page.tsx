"use client";

import Link from "next/link";

const navigationLinks = [
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Technical Writing", href: "/technical-writing" },
];

export default function Home() {
  return (
    <main className="bg-primary text-white min-h-screen w-full">
      <div className="flex flex-col lg:flex-row lg:items-end mt-24">
        <section className="p-5 flex-1 md:m-10 lg:m-20">
          <h3 className="text-sm uppercase md:text-base font-medium">
            Michael Emefienem
          </h3>

          <p className="text-xs mt-5 md:text-sm">
            Software Engineer &amp; Founder.
          </p>

          <p className="text-xs mt-5 md:text-sm max-w-sm">
            I build products, backend systems, and infrastructure that turn
            ideas into real, usable software.
          </p>
        </section>

        <nav
          aria-label="Main navigation"
          className="mt-5 md:m-10 p-5 flex-[2.3]"
        >
          <ul className="flex flex-col gap-5 text-[13vw] lg:text-[8vw] leading-none uppercase">
            {navigationLinks.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="inline-block sonder-font">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
