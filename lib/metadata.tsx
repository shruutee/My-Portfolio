/**
 * Metadatas
 */

import type { Metadata } from "next";

const metadataInfos: Metadata = {
  title: "Shruti Sharma Portfolio | Computer Science Student",
  description:
    "Portfolio of Shruti Sharma, a computer science student based in India. Explore her projects, skills, and learning journey.",
  keywords: [
    "Shruti Sharma",
    "computer science student",
    "India",
    "web developer",
    "portfolio",
    "Next.js",
    "React",
    "artificial intelligence",
    "Python",
    "TypeScript",
    "C++",
  ],
  authors: [{ name: "Shruti Sharma" }],
  creator: "Shruti Sharma",
  publisher: "Shruti Sharma",
  openGraph: {
    title: "Shruti Sharma Portfolio | Computer Science Student",
    description:
      "Discover the portfolio of Shruti Sharma: computer science projects, web development work, and learning highlights from India.",
    url: "https://shruti-sharma.github.io",
    siteName: "Shruti Sharma Portfolio",
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "favicon.png",
  },
  metadataBase: new URL("https://shruti-sharma.github.io"),
};

export default metadataInfos;
