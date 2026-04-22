"use client";

import React from "react";
import Link from "next/link";
import navigationData from "@/data/navigation-data.json";

interface PromoDataSchema {
  promoData: {
    title: string;
    links: { text: string; url: string }[];
  };
}

export const PromoBanner = () => {
  const { title, links } = navigationData.promoData;

  return (
    <div className="w-full bg-secondary py-2 flex flex-col justify-center items-center text-center">
      <div className="container-nike flex flex-col items-center gap-space-1">
        <span className="nike-body-medium text-nike-black leading-tight">
          {title}
        </span>
        <div className="flex gap-space-1 mt-0.5">
          {links.map((link, idx) => (
            <Link
              key={idx}
              href={link.url}
              className="font-nike-body-medium text-[12px] text-nike-black underline underline-offset-2 hover:opacity-70 transition-opacity"
            >
              {link.text}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
