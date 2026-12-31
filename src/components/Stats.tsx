import Link from "next/link";
import React from "react";

export interface Stat {
  value: string | number;
  label: string;
  href?: string;
}

const Stats = ({ items }: { items: Stat[] }) => {
  return (
    <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8">
      {items.map(({ value, label, href }) => {
        const content = (
          <>
            <span className="block sonder-font text-4xl md:text-5xl leading-none">
              {value}
            </span>
            <span className="block text-xs mt-3">{label}</span>
          </>
        );

        return (
          <li key={label} className="border-t border-current pt-4">
            {href ? (
              <Link href={href} className="block hover:line-through">
                {content}
              </Link>
            ) : (
              content
            )}
          </li>
        );
      })}
    </ul>
  );
};

export default Stats;
