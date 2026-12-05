"use client";

import React from "react";
import { PORTFOLIO_STATS } from "@/data/portfolioData";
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

export function PortfolioStats() {
  return (
    <section
      aria-label="Key career highlights"
      className="mx-auto w-full max-w-[1240px] px-4 sm:px-8"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {PORTFOLIO_STATS.map((stat, idx) => (
          <PortfolioReveal key={stat.label} delay={idx * 0.05}>
            <PortfolioLiftCard
              className="rounded-[28px] p-7 flex flex-col gap-1.5 h-full"
              style={GLASS_CARD_STYLE}
            >
              <span
                className={`text-[48px] leading-none font-semibold tracking-[-0.04em] ${
                  stat.accent ? "text-[#FF8A45]" : "text-[#F5F5F7]"
                }`}
              >
                {stat.value}
                {stat.unit && (
                  <span className="text-[24px] font-semibold">{stat.unit}</span>
                )}
              </span>
              <span className="text-[14px] text-[#C4C4CA]">{stat.label}</span>
            </PortfolioLiftCard>
          </PortfolioReveal>
        ))}
      </div>
    </section>
  );
}
