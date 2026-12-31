import Link from "next/link";
import Stats from "@/components/Stats";
import {
  contributions,
  mainLinks,
  mergedPullRequestCount,
  projectLinks,
  technicalPosts,
} from "@/constants";

const stats = [
  {
    value: mergedPullRequestCount,
    label: "Merged open source PRs",
    href: "/open-source",
  },
  {
    value: contributions.length,
    label: "Open source projects contributed to",
    href: "/open-source",
  },
  {
    value: projectLinks.length,
    label: "Products and projects built",
    href: "/projects",
  },
  {
    value: technicalPosts.length,
    label: "Technical articles",
    href: "/technical-writing",
  },
];

export default function Home() {
  return (
    <main className="home bg-primary text-secondary min-h-screen flex-1 min-w-0 flex flex-col justify-between">
      <div className="flex flex-col lg:flex-row lg:items-end mt-10 lg:mt-20">
        <section className="p-5 flex-1 md:mx-10 lg:mx-20">
          <h1 className="text-sm uppercase md:text-base font-medium">
            Michael Emefienem
          </h1>

          <p className="text-xs mt-5 md:text-sm">
            Software Engineer &amp; Founder.
          </p>

          <p className="text-xs mt-5 md:text-sm max-w-sm">
            I build products, backend systems, and infrastructure that turn
            ideas into real, usable software.
          </p>
        </section>

        <nav aria-label="Main navigation" className="md:mx-10 p-5 flex-[2.3]">
          <ul className="flex flex-col gap-4 text-[12vw] lg:text-[6vw] leading-none uppercase">
            {mainLinks.map(({ label, href }) => (
              <li
                key={href}
                className="origin-left lg:hover:scale-[1.04] transition-[.5s_all_ease-in-out]"
              >
                <Link href={href} className="inline-block sonder-font">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <section aria-label="At a glance" className="p-5 my-8 md:mx-10 lg:mx-20">
        <Stats items={stats} />
      </section>
    </main>
  );
}
