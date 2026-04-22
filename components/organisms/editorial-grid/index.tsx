"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface EditorialItem {
  id: string;
  image: string;
  title: string;
  subtitle?: string;
  body?: string;
  ctaText?: string;
  link: string;
}

interface EditorialGridProps {
  title?: string;
  items: EditorialItem[];
  columns?: 1 | 2 | 3;
  className?: string;
  imageAspectRatio?: string; // e.g. "aspect-[4/5]" or "aspect-square"
  variant?: "overlay" | "below";
}

export const EditorialGrid = ({
  title,
  items,
  columns = 2,
  className,
  imageAspectRatio = "aspect-[4/5]",
  variant = "overlay",
}: EditorialGridProps) => {
  const gridColsClass = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  }[columns];

  return (
    <section className={cn("w-full py-12 bg-white overflow-hidden", className)}>
      {/* Section Header */}
      {title && (
        <div className="mb-6 px-4 md:px-12">
          <h2 className="font-nike-heading text-[1.5rem] leading-[1.2] font-medium">
            {title}
          </h2>
        </div>
      )}

      {/* Grid */}
      <div className={cn("grid gap-3 px-4 md:px-12", gridColsClass)}>
        {items.map((item) => (
          <div key={item.id} className="relative group">
            {/* Image Container */}
            <div className={cn("relative w-full overflow-hidden bg-zinc-100", imageAspectRatio)}>
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              
              {variant === "overlay" && (
                <>
                  {/* Content Overlay */}
                  <div className="absolute bottom-10 left-10 right-10 text-white z-10">
                    {item.subtitle && (
                      <p className="nike-body-medium text-lg font-medium mb-1 drop-shadow-md">
                        {item.subtitle}
                      </p>
                    )}
                    <h3 className="nike-display text-2xl md:text-3xl font-medium mb-3 leading-tight drop-shadow-lg">
                      {item.title}
                    </h3>
                    {item.body && (
                      <p className="nike-body text-base mb-6 opacity-90 drop-shadow-sm max-w-[80%]">
                        {item.body}
                      </p>
                    )}
                    {item.ctaText && (
                      <Link
                        href={item.link}
                        className="inline-block bg-white text-black px-4 py-1.5 rounded-full nike-body-medium text-base font-medium transition-transform hover:scale-105 active:scale-95 shadow-lg"
                      >
                        {item.ctaText}
                      </Link>
                    )}
                  </div>
                  {/* Gradient Overlay */}
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                </>
              )}
            </div>

            {/* Text Below Variant */}
            {variant === "below" && (
              <div className="mt-4 flex flex-col items-start">
                {item.subtitle && (
                  <p className="nike-body-medium text-lg font-medium mb-1 text-nike-black">
                    {item.subtitle}
                  </p>
                )}
                <h3 className="nike-display text-xl md:text-2xl font-medium mb-3 leading-tight text-nike-black">
                  {item.title}
                </h3>
                {item.ctaText && (
                  <Link
                    href={item.link}
                    className="nike-body-medium text-base font-medium underline hover:opacity-70 transition-opacity"
                  >
                    {item.ctaText}
                  </Link>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default EditorialGrid;
