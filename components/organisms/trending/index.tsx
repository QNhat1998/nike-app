"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { AspectRatio } from "@/components/atoms";
import homeData from "@/data/home-data.json";

const { trendingData } = homeData;

export const TrendingSection = () => {
  return (
    <section className="w-full py-20 bg-white overflow-hidden">
      <div className="container-nike px-0!">
        {/* Section Header (Maintains branding alignment) */}
        <div className="mb-6 px-12 flex justify-between items-end">
          <h1 className="font-nike-heading text-[1.5rem] leading-[1.2] font-medium tracking-tight">
            {trendingData.title}
          </h1>
        </div>

        {/* Horizontal Filmstrip Layout (Bleeds to container edges) */}
        <div className="flex flex-nowrap overflow-x-auto no-scrollbar gap-3 pb-8 px-12">
          {trendingData.items.map((item) => (
            <div
              key={item.id}
              className="group relative block flex-1 min-w-[440px] overflow-hidden"
            >
              {/* Official Shadcn AspectRatio: 0.81481 */}
              <AspectRatio
                ratio={0.81481}
                className="bg-zinc-100 overflow-hidden"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                  unoptimized
                  sizes="440px"
                />

                {/* Card Overlay (Standard Nike Overlay) */}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/60 via-transparent to-transparent pointer-events-none z-10" />

                <div className="absolute bottom-10 left-10 right-10 text-white z-20">
                  <p className="nike-body-medium text-lg font-medium mb-1 opacity-90">
                    {item.subtitle}
                  </p>
                  <h3 className="font-nike-heading text-2xl font-medium mb-5 leading-tight">
                    {item.title}
                  </h3>
                  <Link
                    href={item.link}
                    className="inline-block bg-white text-black px-4 py-1.5 rounded-full nike-body-medium text-base font-medium transition-transform hover:scale-105 active:scale-95"
                  >
                    {item.ctaText}
                  </Link>
                </div>
              </AspectRatio>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingSection;
