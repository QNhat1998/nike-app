"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import homeData from "@/data/home-data.json";

const { featuredData } = homeData;

export const FeaturedSection = () => {
  return (
    <section className="w-full py-12 bg-white overflow-hidden">
      {/* Section Header */}
      <div className="mb-6 px-12">
        <h1 className="font-nike-heading text-[1.5rem] leading-[1.2] font-medium">
          {featuredData.title}
        </h1>
      </div>

      {/* 2-Column Grid for Featured Items */}
      <div className="grid grid-cols-1 md:grid-cols-2">
        {featuredData.items.map((item) => (
          <div key={item.id} className="relative overflow-hidden">
            <div
              className="relative w-full bg-zinc-100 overflow-hidden"
              style={{ paddingBottom: "120.77294685990339%" }}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-fill transition-transform duration-1000 ease-in-out"
              />
            </div>

            {/* Content Overlay/Details (Nike standard: text overlay on dark media) */}
            <div className="absolute bottom-10 left-10 right-10 text-white z-10">
              <p className="nike-body-medium text-lg font-medium mb-1 drop-shadow-md">
                {item.subtitle}
              </p>
              <h3 className="nike-display text-2xl md:text-3xl font-medium mb-3 leading-tight drop-shadow-lg">
                {item.title}
              </h3>
              <p className="nike-body text-base mb-6 opacity-90 drop-shadow-sm max-w-[80%]">
                {item.body}
              </p>
              <Link
                href={item.link}
                className="inline-block bg-white text-black px-4 py-1.5 rounded-full nike-body-medium text-base font-medium transition-transform hover:scale-105 active:scale-95 shadow-lg"
              >
                {item.ctaText}
              </Link>
            </div>

            {/* Subtle overlay to ensure text readability */}
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedSection;
