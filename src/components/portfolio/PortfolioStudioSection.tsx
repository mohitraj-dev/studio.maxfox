"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { PORTFOLIO_STUDIO_SECTION } from "@/data/portfolioData";
import {
  PortfolioReveal,
  PortfolioLiftCard,
} from "@/components/portfolio/MotionPrimitives";

const GLASS_CARD_STYLE: React.CSSProperties = {
  background:
    "linear-gradient(150deg, rgba(255,255,255,0.085), rgba(255,255,255,0.025))",
  border: "1px solid rgba(255,255,255,0.11)",
  boxShadow:
    "inset 0 1px 0 rgba(255,255,255,0.07), 0 24px 60px rgba(0,0,0,0.35)",
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
};

export function PortfolioStudioSection() {
  return (
    <section
      id="studio"
      className="mx-auto w-full max-w-[1240px] px-4 sm:px-8 pt-24 sm:pt-[112px]"
    >
      <PortfolioReveal>
        <PortfolioLiftCard
          className="rounded-[40px] p-7 sm:p-12"
          style={GLASS_CARD_STYLE}
        >
          <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-12">
            <Image
              src={PORTFOLIO_STUDIO_SECTION.logoSrc}
              alt={PORTFOLIO_STUDIO_SECTION.logoAlt}
              width={651}
              height={800}
              className="w-[180px] sm:w-[220px] h-auto object-contain shrink-0"
            />

            <div className="flex-1 min-w-0 flex flex-col gap-4">
              <span className="text-[13px] font-semibold tracking-[0.18em] text-[#FF8A45]">
                {PORTFOLIO_STUDIO_SECTION.eyebrow}
              </span>
              <h2 className="m-0 text-[28px] sm:text-[36px] leading-[1.12] font-semibold tracking-[-0.03em] text-[#F5F5F7]">
                {PORTFOLIO_STUDIO_SECTION.heading}
              </h2>
              <p className="m-0 text-[16px] leading-[1.7] text-[#C4C4CA]">
                {PORTFOLIO_STUDIO_SECTION.description}
              </p>
              <Link
                href={PORTFOLIO_STUDIO_SECTION.linkHref}
                className="inline-flex min-h-[44px] w-fit items-center font-semibold text-[#FF9A52] transition-colors hover:text-[#FF7A2E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7A2E] rounded"
              >
                {PORTFOLIO_STUDIO_SECTION.linkLabel}
              </Link>
            </div>
          </div>
        </PortfolioLiftCard>
      </PortfolioReveal>
    </section>
  );
}
