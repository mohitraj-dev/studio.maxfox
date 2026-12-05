"use client";

import React from "react";
import { PORTFOLIO_SKILLS_SECTION } from "@/data/portfolioData";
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

export function PortfolioSkills() {
  return (
    <section
      id="skills"
      className="mx-auto w-full max-w-[1240px] px-4 sm:px-8 pt-24 sm:pt-[112px] flex flex-col gap-9"
    >
      <PortfolioReveal className="flex flex-col gap-3">
        <span className="text-[13px] font-semibold tracking-[0.18em] text-[#FF8A45]">
          {PORTFOLIO_SKILLS_SECTION.eyebrow}
        </span>
        <h2 className="m-0 text-[34px] sm:text-[44px] leading-[1.08] font-semibold tracking-[-0.035em] text-[#F5F5F7]">
          {PORTFOLIO_SKILLS_SECTION.heading}
        </h2>
      </PortfolioReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {PORTFOLIO_SKILLS_SECTION.skills.map((skill, idx) => (
          <PortfolioReveal key={skill.number} delay={idx * 0.04}>
            <PortfolioLiftCard
              className="rounded-[30px] p-8 flex flex-col gap-3.5 h-full"
              style={GLASS_CARD_STYLE}
            >
              <article className="flex flex-col gap-3.5">
                <span className="text-[13px] font-medium text-[#FF8A45]">
                  {skill.number}
                </span>
                <h3 className="m-0 text-[22px] font-semibold text-[#F5F5F7]">
                  {skill.title}
                </h3>
                <p className="m-0 text-[15px] leading-[1.65] text-[#BCBCC3]">
                  {skill.description}
                </p>
              </article>
            </PortfolioLiftCard>
          </PortfolioReveal>
        ))}
      </div>

      <PortfolioReveal delay={0.1}>
        <div className="flex flex-wrap gap-2.5 text-[13px] text-[#D6D6DB]">
          {PORTFOLIO_SKILLS_SECTION.tools.map((tool) => (
            <span
              key={tool}
              className="rounded-full px-[18px] py-2.5"
              style={GLASS_CARD_STYLE}
            >
              {tool}
            </span>
          ))}
        </div>
      </PortfolioReveal>
    </section>
  );
}
