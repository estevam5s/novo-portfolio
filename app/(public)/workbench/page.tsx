import { WorkbenchPageContent } from "@/components/public/workbench/workbench-page-content";
import type { Metadata } from "next";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://eindev.ir';

export const metadata: Metadata = {
  title: "Workbench",
  description: "Experimentos ativos, protótipos e trabalhos em andamento. Uma olhada no laboratório digital onde as ideias tomam forma.",
  keywords: ["experimentos", "protótipos", "trabalho em andamento", "playground", "ferramentas de desenvolvimento"],
  openGraph: {
    title: "Workbench — Estevam",
    description: "Experimentos ativos, protótipos e trabalhos em andamento.",
    url: `${baseUrl}/workbench`,
    type: "website",
    images: [
      {
        url: `${baseUrl}/og-image-workbench.png`,
        width: 1200,
        height: 630,
        alt: "Workbench Estevam",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Workbench — Estevam",
    description: "Experimentos ativos, protótipos e trabalhos em andamento.",
    images: [`${baseUrl}/og-image-workbench.png`],
  },
  alternates: {
    canonical: `${baseUrl}/workbench`,
  },
};

export default function WorkbenchPage() {
  return (
    <div className="pt-24">
      <WorkbenchPageContent />
    </div>
  );
}
