"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { PORTFOLIO_NAV } from "@/data/portfolioData";

const GLASS_STYLE: React.CSSProperties = {
  background:
    "linear-gradient(150deg, rgba(255,255,255,0.085), rgba(255,255,255,0.025))",
  border: "1px solid rgba(255,255,255,0.11)",
  boxShadow:
    "inset 0 1px 0 rgba(255,255,255,0.07), 0 24px 60px rgba(0,0,0,0.35)",
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
};

export function PortfolioNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="mx-auto w-full max-w-[1240px] px-4 sm:px-8 pt-6">
      <nav
        aria-label="Portfolio navigation"
        className="flex items-center justify-between gap-4 rounded-full py-3 pl-[22px] pr-[14px]"
        style={GLASS_STYLE}
      >
        <Link
          href="/portfolio"
          className="flex items-center gap-3 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7A2E]"
        >
          <Image
            src={PORTFOLIO_NAV.markSrc}
            alt={PORTFOLIO_NAV.markAlt}
            width={565}
            height={514}
            priority
            className="h-[30px] w-auto object-contain"
          />
          <span className="text-[15px] font-semibold tracking-[0.02em] text-[#F5F5F7]">
            {PORTFOLIO_NAV.brandName}
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 lg:gap-[34px] text-[14px]">
          {PORTFOLIO_NAV.links.map((link) =>
            link.href.startsWith("/") ? (
              <Link
                key={link.href}
                href={link.href}
                className="text-[#F5F5F7] transition-colors hover:text-[#FF9A52] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7A2E] rounded"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="text-[#F5F5F7] transition-colors hover:text-[#FF9A52] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7A2E] rounded"
              >
                {link.label}
              </a>
            )
          )}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={PORTFOLIO_NAV.cta.href}
            className="inline-flex h-[44px] items-center rounded-full bg-[#F5F5F7] px-[22px] text-[14px] font-semibold text-[#09090B] transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7A2E]"
          >
            {PORTFOLIO_NAV.cta.label}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex h-[44px] w-[44px] items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#F5F5F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A2E] cursor-pointer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          className="md:hidden mt-3 rounded-[28px] p-5 flex flex-col gap-3"
          style={GLASS_STYLE}
        >
          {PORTFOLIO_NAV.links.map((link) =>
            link.href.startsWith("/") ? (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-[15px] font-medium text-[#F5F5F7] hover:text-[#FF9A52]"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-[15px] font-medium text-[#F5F5F7] hover:text-[#FF9A52]"
              >
                {link.label}
              </a>
            )
          )}
        </div>
      )}
    </header>
  );
}
