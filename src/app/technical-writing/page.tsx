import Loading from "@/components/Loading";
import { Metadata } from "next";
import TechnicalPostsPageContent from "./TechnicalPostsPageContent";

export const metadata: Metadata = {
  title: "Michael - Technical Writing",
  description:
    "Technical articles by Michael Emefienem covering backend engineering, distributed systems, payment infrastructure, databases, and software reliability.",
  creator: "Michael Emefienem",
};

const TechnicalPosts = () => {
  return (
    <main className="text-primary projects bg-secondary min-h-screen">
      <Loading invertedColor />

      <TechnicalPostsPageContent />
    </main>
  );
};

export default TechnicalPosts;
