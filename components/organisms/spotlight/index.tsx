"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import homeData from "@/data/home-data.json";

const { spotlightData } = homeData;

export const SpotlightSection = () => {
  return (
    <section className="w-full pt-[84px] pb-20 bg-white">
      <div className="container-nike flex flex-col items-center">
        {/* Main Content Wrapper - Limited to 66.66% width on desktop */}
        <div className="w-full sm:w-[83.33%] lg:w-[66.66%]">
          {/* Header Section */}
          <div className="text-center mb-16">
            <h2
              className="font-nike-display uppercase tracking-tighter mb-2"
              style={{
                fontSize: "clamp(3rem, 10vw, 6rem)",
                lineHeight: "0.9",
                fontWeight: 500,
              }}
            >
              {spotlightData.title}
            </h2>
            <div className="font-nike-body-medium text-nike-black mx-auto px-4">
              {spotlightData.description}
            </div>
          </div>

          {/* Category Selector UI (Team Selector Grid) */}
          <div className="flex flex-wrap justify-center">
            {spotlightData.items.map((item) => (
              <Link
                key={item.id}
                href={item.link}
                className="flex flex-col items-center group text-center mb-[60px] mx-[2px] basis-[calc(33.33%-4px)] sm:basis-[calc(12.5%-4px)]"
              >
                <div className="w-[72px] h-[72px] relative transition-opacity duration-300 group-hover:opacity-70">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-contain"
                    sizes="72px"
                  />
                </div>
                <span
                  className="px-1 block"
                  style={{
                    maxWidth: "86px",
                    wordBreak: "break-word",
                    fontSize: "0.75rem",
                    lineHeight: "1.5",
                    fontWeight: 400,
                    fontFamily:
                      "'Helvetica Now Text', Helvetica, Arial, sans-serif",
                  }}
                >
                  <b className="font-bold">{item.title}</b>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpotlightSection;
