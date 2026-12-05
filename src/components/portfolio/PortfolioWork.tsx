"use client";

import React from "react";
import { PORTFOLIO_WORK_SECTION } from "@/data/portfolioData";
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

export function PortfolioWork() {
  const { featured, items } = PORTFOLIO_WORK_SECTION;

  return (
    <section
      id="work"
      className="mx-auto w-full max-w-[1240px] px-4 sm:px-8 pt-24 sm:pt-[112px] flex flex-col gap-9"
    >
      <PortfolioReveal className="flex flex-col gap-3">
        <span className="text-[13px] font-semibold tracking-[0.18em] text-[#FF8A45]">
          {PORTFOLIO_WORK_SECTION.eyebrow}
        </span>
        <h2 className="m-0 text-[34px] sm:text-[44px] leading-[1.08] font-semibold tracking-[-0.035em] text-[#F5F5F7]">
          {PORTFOLIO_WORK_SECTION.heading}
        </h2>
      </PortfolioReveal>

      {/* Large Featured Film Card */}
      <PortfolioReveal>
        <PortfolioLiftCard
          className="rounded-[36px] p-3.5"
          style={GLASS_CARD_STYLE}
        >
          <article
            className="min-h-[340px] sm:h-[440px] rounded-[26px] p-6 sm:p-[30px] flex flex-col justify-between items-start"
            style={{ background: featured.gradient }}
          >
            <span className="rounded-full bg-black/45 px-3.5 py-2 text-[13px] text-[#F5F5F7] backdrop-blur-md border border-white/10">
              {featured.badge}
            </span>

            <div className="flex flex-col gap-2">
              <h3 className="m-0 text-[30px] sm:text-[40px] font-semibold tracking-[-0.03em] text-[#F5F5F7]">
                {featured.title}
              </h3>
              <p className="m-0 text-[15px] text-[#E4E4E8]">
                {featured.previewLabel}
              </p>
            </div>
          </article>
        </PortfolioLiftCard>
      </PortfolioReveal>

      {/* Three Smaller Work Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {items.map((item, idx) => (
          <PortfolioReveal key={item.id} delay={idx * 0.06}>
            <PortfolioLiftCard
              className="rounded-[30px] p-3 h-full"
              style={GLASS_CARD_STYLE}
            >
              <article className="flex flex-col h-full">
                <div
                  className="h-[220px] sm:h-[240px] rounded-[22px] flex items-center justify-center px-4 text-center"
                  style={{ background: item.gradient }}
                >
                  <span className="rounded-full border border-white/15 bg-black/35 px-4 py-1.5 text-[13px] text-[#E4E4E8] backdrop-blur-md">
                    {item.previewLabel}
                  </span>
                </div>

                <div className="px-3 pt-[18px] pb-2.5 flex flex-col gap-1.5">
                  <h3 className="m-0 text-[18px] font-semibold text-[#F5F5F7]">
                    {item.title}
                  </h3>
                  <span className="text-[13px] text-[#B4B4BB]">
                    {item.status}
                  </span>
                </div>
              </article>
            </PortfolioLiftCard>
          </PortfolioReveal>
        ))}
      </div>
    </section>
  );
}
