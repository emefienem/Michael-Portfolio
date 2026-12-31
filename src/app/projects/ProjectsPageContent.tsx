"use client";

import { projectLinks } from "@/constants";
import gsap from "gsap";
import React, { useEffect, useRef } from "react";

const ProjectsPageContent = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      const elements = containerRef.current.querySelectorAll(
        ".link, .gsap-opacity"
      );

      const tl = gsap.timeline({ defaults: { ease: "power3" } });

      tl.from(elements, {
        duration: 1,
        y: 10,
        opacity: 0,
        stagger: 0.1,
        delay: 1,
      });
    }
  }, []);

  return (
    <div className="flex flex-col lg:flex-row mt-10 lg:mt-20" ref={containerRef}>
      <section className="p-5 flex-1 md:mx-10 lg:mx-20 lg:sticky lg:top-20 lg:self-start">
        <h1 className="gsap-opacity text-sm uppercase md:text-base">
          Projects
        </h1>

        <p className="gsap-opacity text-xs mt-5 md:text-sm">
          A selection of products and systems I&apos;ve built across
          payments, automation, AI, and web applications.
        </p>

        <p className="gsap-opacity text-xs mt-5 md:text-sm">
          My work has increasingly moved from building interfaces to designing
          the systems behind products—from APIs and databases to distributed
          services, payment infrastructure, and developer-focused platforms.
        </p>
      </section>

      <section className="md:mx-10 p-5 flex-[2.3] min-w-0">
        <ul>
          {projectLinks.map(({ href, title, summary, role }) => (
            <li key={href} className="link border-t border-primary/20">
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="group block py-7"
              >
                <h2 className="origin-left lg:group-hover:scale-[1.04] transition-transform duration-500 uppercase sonder-font text-[10vw] lg:text-[5vw] leading-none">
                  {title}
                </h2>

                <div className="flex flex-wrap justify-between gap-x-10 gap-y-2 mt-4 text-xs md:text-sm">
                  <p>
                    {summary}
                    <span className="block mt-1 text-xs opacity-70">
                      {role}
                    </span>
                  </p>

                  <span className="text-xs uppercase underline underline-offset-4 group-hover:line-through">
                    {href.includes("github.com") ? "Source" : "Visit"} ↗
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default ProjectsPageContent;
