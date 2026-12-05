"use client";

import React from "react";
import { PORTFOLIO_CONTACT } from "@/data/portfolioData";
import { PortfolioReveal } from "@/components/portfolio/MotionPrimitives";

const GLASS_BTN_STYLE: React.CSSProperties = {
  background:
    "linear-gradient(150deg, rgba(255,255,255,0.085), rgba(255,255,255,0.025))",
  border: "1px solid rgba(255,255,255,0.11)",
  boxShadow:
    "inset 0 1px 0 rgba(255,255,255,0.07), 0 24px 60px rgba(0,0,0,0.35)",
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
};

export function PortfolioFooter() {
  return (
    <footer
      id="contact"
      className="mx-auto w-full max-w-[1240px] px-4 sm:px-8 pt-24 sm:pt-[112px] pb-10 flex flex-col items-center gap-[26px] text-center"
    >
      <PortfolioReveal className="flex flex-col items-center gap-[26px]">
        <h2 className="m-0 text-[38px] sm:text-[52px] lg:text-[60px] leading-[1.08] font-semibold tracking-[-0.04em] text-[#F5F5F7]">
          {PORTFOLIO_CONTACT.headingLead}
          <br />
          <span className="text-[#FF7A2E]">
            {PORTFOLIO_CONTACT.headingAccent}
          </span>
        </h2>

        <div className="flex flex-wrap justify-center gap-3.5">
          <a
            href={`mailto:${PORTFOLIO_CONTACT.email}`}
            className="inline-flex min-h-[54px] items-center rounded-[18px] bg-[#FF7A2E] px-7 text-[15px] font-semibold text-[#140801] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7A2E]"
          >
            {PORTFOLIO_CONTACT.email}
          </a>

          <a
            href={PORTFOLIO_CONTACT.phoneHref}
            className="inline-flex min-h-[54px] items-center rounded-[18px] px-7 text-[15px] text-[#F5F5F7] transition-transform hover:-translate-y-0.5 hover:text-[#FF9A52] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7A2E]"
            style={GLASS_BTN_STYLE}
          >
            {PORTFOLIO_CONTACT.phoneDisplay}
          </a>

          <a
            href={PORTFOLIO_CONTACT.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[54px] items-center rounded-[18px] px-7 text-[15px] text-[#F5F5F7] transition-transform hover:-translate-y-0.5 hover:text-[#FF9A52] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7A2E]"
            style={GLASS_BTN_STYLE}
          >
            {PORTFOLIO_CONTACT.instagramLabel}
          </a>
        </div>
      </PortfolioReveal>

      <span className="mt-12 text-[13px] text-[#96969E]">
        {PORTFOLIO_CONTACT.copyright}
      </span>
    </footer>
  );
}
