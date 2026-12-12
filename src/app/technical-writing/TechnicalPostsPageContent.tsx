"use client";

import { technicalPosts } from "@/constants";
import gsap from "gsap";
import React, { useEffect, useRef } from "react";

const TechnicalPostsPageContent = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const elements = containerRef.current.querySelectorAll(
      ".gsap-opacity, .post-item",
    );

    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
    });

    tl.from(elements, {
      duration: 0.8,
      y: 15,
      opacity: 0,
      stagger: 0.08,
      delay: 0.5,
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div ref={containerRef} className="flex flex-col lg:flex-row mt-20">
      {/* Introduction */}
      <section className="p-5 flex-1 md:m-10 lg:m-20 lg:sticky lg:top-20 lg:self-start">
        <h3 className="gsap-opacity text-sm uppercase md:text-base">
          Technical Writing
        </h3>

        <p className="gsap-opacity text-xs mt-5 md:text-sm">
          Engineering thoughts, technical deep dives, and lessons from building
          software systems.
        </p>

        <p className="gsap-opacity text-xs mt-5 md:text-sm">
          I write about backend engineering, distributed systems, payment
          infrastructure, databases, and system reliability.
        </p>

        <p className="gsap-opacity text-xs mt-5 md:text-sm">
          These articles document how I approach engineering problems,
          understand system behaviour, and think about building reliable
          software.
        </p>

        <div className="gsap-opacity flex gap-5 mt-8 text-xs uppercase">
          <a
            href="https://linkedin.com/in/emefienem"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4"
          >
            LinkedIn ↗
          </a>

          <a
            href="https://medium.com/@emefienem"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4"
          >
            Medium ↗
          </a>
        </div>
      </section>

      {/* Articles */}
      <section className="mt-5 md:mx-10 md:my-5 p-5 flex-[2]">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-xs uppercase">Selected Articles</h3>

          <span className="text-xs opacity-60">
            {technicalPosts.length} Articles
          </span>
        </div>

        <ul className="flex flex-col">
          {technicalPosts.map((post, index) => (
            <li
              key={post.title}
              className="post-item py-7 border-t border-primary/20"
            >
              <div className="flex justify-between items-center gap-3">
                <span className="text-[10px] uppercase opacity-60">
                  {post.category}
                </span>

                <span className="text-[10px] opacity-50">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h2 className="text-xl md:text-2xl lg:text-3xl mt-4 sonder-font uppercase leading-tight">
                {post.title}
              </h2>

              <p className="text-xs md:text-sm mt-4 opacity-70 max-w-xl">
                {post.description}
              </p>

              <div className="flex flex-wrap gap-5 mt-6 text-xs uppercase">
                {post.linkedin && (
                  <a
                    href={post.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4 hover:opacity-60 transition-opacity"
                  >
                    LinkedIn ↗
                  </a>
                )}

                {post.medium && (
                  <a
                    href={post.medium}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4 hover:opacity-60 transition-opacity"
                  >
                    Medium ↗
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default TechnicalPostsPageContent;
