import Loading from "@/components/Loading";
import { Metadata } from "next";
import OpenSourcePageContent from "./OpenSourcePageContent";

export const metadata: Metadata = {
  title: "Michael - Open Source",
  description:
    "Merged open source contributions by Michael Emefienem in Rust, TypeScript, JavaScript and Python, each linked to its pull request on GitHub.",
  creator: "Michael Emefienem",
};

const OpenSource = () => {
  return (
    <main className="text-primary projects bg-secondary min-h-screen flex-1 min-w-0">
      <Loading invertedColor />

      <OpenSourcePageContent />
    </main>
  );
};

export default OpenSource;
