"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { PORTFOLIO_HERO } from "@/data/portfolioData";

const GLASS_CARD_STYLE: React.CSSProperties = {
  background:
    "linear-gradient(150deg, rgba(255,255,255,0.085), rgba(255,255,255,0.025))",
  border: "1px solid rgba(255,255,255,0.11)",
  boxShadow:
    "inset 0 1px 0 rgba(255,255,255,0.07), 0 24px 60px rgba(0,0,0,0.35)",
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
};

export function PortfolioHero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="mx-auto w-full max-w-[1240px] px-4 sm:px-8 pt-14 sm:pt-[72px] pb-14 sm:pb-[72px]"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12 lg:gap-[56px]">
        {/* Left Column */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 min-w-0 flex flex-col items-start gap-7"
        >
          <div
            className="inline-flex items-center gap-2.5 rounded-full px-4 py-[9px] text-[13px] text-[#D6D6DB]"
            style={GLASS_CARD_STYLE}
          >
            <span className="h-2 w-2 rounded-full bg-[#FF7A2E]" />
            <span>{PORTFOLIO_HERO.availability}</span>
          </div>

          <h1 className="m-0 text-[44px] sm:text-[62px] lg:text-[76px] leading-[1.02] font-semibold tracking-[-0.045em] text-[#F5F5F7]">
            {PORTFOLIO_HERO.headlineLead}
            <br />
            {PORTFOLIO_HERO.headlineMid}{" "}
            <span className="text-[#FF7A2E]">
              {PORTFOLIO_HERO.headlineAccent}
            </span>
          </h1>

          <p className="m-0 max-w-[540px] text-[17px] sm:text-[18px] leading-[1.65] font-light text-[#C4C4CA]">
            {PORTFOLIO_HERO.intro}
          </p>

          <div className="flex flex-wrap gap-3.5">
            <a
              href={PORTFOLIO_HERO.primaryCta.href}
              className="inline-flex h-[54px] items-center rounded-[18px] bg-[#FF7A2E] px-[30px] text-[15px] font-semibold text-[#140801] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7A2E]"
            >
              {PORTFOLIO_HERO.primaryCta.label}
            </a>
            <a
              href={PORTFOLIO_HERO.secondaryCta.href}
              className="inline-flex h-[54px] items-center rounded-[18px] px-[30px] text-[15px] font-medium text-[#F5F5F7] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7A2E]"
              style={GLASS_CARD_STYLE}
            >
              {PORTFOLIO_HERO.secondaryCta.label}
            </a>
          </div>
        </motion.div>

        {/* Right Portrait Card */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-[460px] lg:flex-[1_1_380px] min-w-0 mx-auto lg:mx-0"
        >
          <div className="rounded-[40px] p-3.5" style={GLASS_CARD_STYLE}>
            <div
              className="relative aspect-[4/4.6] overflow-hidden rounded-[28px]"
              style={{
                background:
                  "radial-gradient(circle at 50% 38%, #ff8a3d 0%, #a63f0c 38%, #1b0d06 76%)",
              }}
            >
              <Image
                src={PORTFOLIO_HERO.card.portraitSrc}
                alt={PORTFOLIO_HERO.card.portraitAlt}
                width={800}
                height={800}
                priority
                className="absolute bottom-0 left-0 w-full h-auto object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-3 px-3 pt-[18px] pb-1.5">
              <div className="flex flex-col gap-1">
                <span className="text-[18px] font-semibold text-[#F5F5F7]">
                  {PORTFOLIO_HERO.card.name}
                </span>
                <span className="text-[13px] text-[#B4B4BB]">
                  {PORTFOLIO_HERO.card.subtitle}
                </span>
              </div>
              <Image
                src={PORTFOLIO_HERO.card.markSrc}
                alt=""
                width={565}
                height={514}
                aria-hidden="true"
                className="h-10 w-auto object-contain"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
