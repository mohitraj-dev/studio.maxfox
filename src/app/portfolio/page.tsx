import type { Metadata } from "next";
import { PortfolioNavbar } from "@/components/portfolio/PortfolioNavbar";
import { PortfolioHero } from "@/components/portfolio/PortfolioHero";
import { PortfolioStats } from "@/components/portfolio/PortfolioStats";
import { PortfolioSkills } from "@/components/portfolio/PortfolioSkills";
import { PortfolioWork } from "@/components/portfolio/PortfolioWork";
import { PortfolioStudioSection } from "@/components/portfolio/PortfolioStudioSection";
import { PortfolioFooter } from "@/components/portfolio/PortfolioFooter";

export const metadata: Metadata = {
  title: "Mohit Raj — Portfolio | MaxFox Studio",
  description:
    "Mohit Raj — Indie and AI filmmaker, video editor, and designer. Founder and Creative Director of MaxFox Studio. Stories you can see, hear and feel.",
  openGraph: {
    title: "Mohit Raj — Portfolio | MaxFox Studio",
    description:
      "Indie and AI filmmaker, video editor and designer. Founder and Creative Director of MaxFox Studio.",
    url: "https://www.maxfoxstudio.com/portfolio",
    siteName: "MaxFox Studio",
    type: "website",
    images: [
      {
        url: "/assets/portfolio/portrait.png",
        alt: "Portrait of Mohit Raj",
      },
    ],
  },
};

export default function PortfolioPage() {
  return (
    <div
      className="min-h-screen w-full overflow-x-hidden text-[#F5F5F7]"
      style={{
        fontFamily: "var(--font-inter), Inter, system-ui, sans-serif",
        background:
          "radial-gradient(900px 620px at 82% 300px, rgba(242,106,33,0.30), rgba(242,106,33,0) 70%), radial-gradient(800px 700px at 0% 1500px, rgba(242,106,33,0.16), rgba(242,106,33,0) 70%), radial-gradient(900px 600px at 70% 100%, rgba(242,106,33,0.22), rgba(242,106,33,0) 70%), #09090b",
      }}
    >
      <PortfolioNavbar />
      <main>
        <PortfolioHero />
        <PortfolioStats />
        <PortfolioSkills />
        <PortfolioWork />
        <PortfolioStudioSection />
      </main>
      <PortfolioFooter />
    </div>
  );
}
