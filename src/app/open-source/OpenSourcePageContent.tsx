"use client";

import Stats from "@/components/Stats";
import {
  Contribution,
  contributionLanguages,
  contributions,
  mergedPullRequestCount,
  mergedPullRequestsUrl,
} from "@/constants";
import gsap from "gsap";
import React, { useEffect, useRef } from "react";

const stats = [
  { value: mergedPullRequestCount, label: "Pull requests merged" },
  { value: contributions.length, label: "Projects contributed to" },
  {
    value: contributionLanguages.length,
    label: contributionLanguages.join(", "),
  },
  { value: "18k+", label: "GitHub stars on OpenSRE" },
];

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

const MergedBadge = () => (
  <span className="inline-flex items-center gap-1.5 bg-primary text-secondary rounded-full px-2.5 py-1 text-xs font-medium">
    <svg
      viewBox="0 0 16 16"
      className="w-3 h-3"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <circle cx="4" cy="3" r="1.75" />
      <circle cx="4" cy="13" r="1.75" />
      <circle cx="12" cy="8.5" r="1.75" />
      <path d="M4 4.75v6.5M4 4.75c0 2.5 2.5 3.75 6.25 3.75" />
    </svg>
    Merged
  </span>
);

const ContributionItem = ({
  project,
  repo,
  about,
  languages,
  tools = [],
  highlight,
  points,
  pullRequests,
  quote,
}: Contribution) => {
  const repoUrl = `https://github.com/${repo}`;

  return (
    <li className="contribution py-10 border-t border-primary/20">
      <h2 className="text-4xl md:text-5xl lg:text-[4vw] leading-none uppercase sonder-font">
        <a
          href={repoUrl}
          target="_blank"
          rel="noreferrer"
          className="hover:line-through"
        >
          {project}
        </a>
      </h2>

      <p className="text-xs md:text-sm mt-4">{about}</p>
      <p className="text-xs mt-2 opacity-70">
        {[...languages, ...tools].join(" / ")}
      </p>

      {highlight && (
        <p className="text-xl md:text-2xl mt-6 max-w-2xl sonder-font">
          {highlight}
        </p>
      )}

      <ul className="mt-6 max-w-2xl list-disc pl-4 flex flex-col gap-3 text-xs md:text-sm leading-relaxed">
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>

      {quote && (
        <p className="mt-6 text-xs md:text-sm">
          &ldquo;{quote.text}&rdquo;{" "}
          <a
            href={quote.href}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4 hover:line-through"
          >
            Maintainer&apos;s approval review ↗
          </a>
        </p>
      )}

      <ul className="mt-8 flex flex-col gap-3">
        {pullRequests.map(({ number, title, mergedAt }) => (
          <li key={number}>
            <a
              href={`${repoUrl}/pull/${number}`}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-wrap sm:flex-nowrap items-center gap-x-4 gap-y-2 border border-primary/20 hover:border-primary transition-colors p-4 text-xs md:text-sm"
            >
              <MergedBadge />
              <span className="order-last sm:order-none basis-full sm:basis-0 sm:flex-1 underline underline-offset-4 group-hover:line-through">
                #{number} {title} ↗
              </span>
              <time dateTime={mergedAt} className="text-xs opacity-70">
                {formatDate(mergedAt)}
              </time>
            </a>
          </li>
        ))}
      </ul>
    </li>
  );
};

const OpenSourcePageContent = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const tween = gsap.from(
      containerRef.current.querySelectorAll(".gsap-opacity, .contribution"),
      {
        duration: 0.8,
        y: 15,
        opacity: 0,
        ease: "power3.out",
        stagger: 0.08,
        delay: 0.5,
      }
    );

    return () => {
      tween.kill();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="flex flex-col lg:flex-row mt-10 lg:mt-20"
    >
      <section className="p-5 flex-1 md:mx-10 lg:mx-20 lg:sticky lg:top-20 lg:self-start">
        <h1 className="gsap-opacity text-sm uppercase md:text-base">
          Open Source
        </h1>

        <p className="gsap-opacity text-xs mt-5 md:text-sm">
          Contributions to projects I don&apos;t own, reviewed and merged by
          their maintainers.
        </p>

        <p className="gsap-opacity text-xs mt-5 md:text-sm">
          Every entry links to its pull request on GitHub, where you can read
          the code, the review and the merge record.
        </p>

        <a
          href={mergedPullRequestsUrl}
          target="_blank"
          rel="noreferrer"
          className="gsap-opacity inline-block mt-8 text-xs uppercase underline underline-offset-4 hover:line-through"
        >
          Verify on GitHub ↗
        </a>
      </section>

      <section className="md:mx-10 p-5 flex-[2.3] min-w-0">
        <div className="gsap-opacity mb-14">
          <Stats items={stats} />
        </div>

        <ul>
          {contributions.map((contribution) => (
            <ContributionItem key={contribution.repo} {...contribution} />
          ))}
        </ul>
      </section>
    </div>
  );
};

export default OpenSourcePageContent;
