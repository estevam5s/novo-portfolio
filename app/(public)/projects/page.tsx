import { ProjectsPageContent } from "@/components/public/projects/projects-page-content";
import type { Metadata } from "next";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://eindev.ir';

export const metadata: Metadata = {
  title: "Projetos",
  description: "Explore projetos open source, experimentos e ferramentas. De aplicações web à programação de sistemas, mergulhe no código.",
  keywords: ["open source", "projetos", "desenvolvimento web", "programação de sistemas", "experimentos"],
  openGraph: {
    title: "Projetos — Estevam",
    description: "Explore projetos open source, experimentos e ferramentas.",
    url: `${baseUrl}/projects`,
    type: "website",
    images: [
      {
        url: `${baseUrl}/og-image-projects.png`,
        width: 1200,
        height: 630,
        alt: "Projetos Estevam",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projetos — Estevam",
    description: "Explore projetos open source, experimentos e ferramentas.",
    images: [`${baseUrl}/og-image-projects.png`],
  },
  alternates: {
    canonical: `${baseUrl}/projects`,
  },
};

export default function ProjectsPage() {
  return (
    <div className="pt-24">
      <ProjectsPageContent />
    </div>
  );
}
