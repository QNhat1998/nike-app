"use client";

import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/atoms/carousel";

interface ShelfCarouselProps<T> {
  title: string;
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  itemClassName?: string;
}

export function ShelfCarousel<T>({
  title,
  items,
  renderItem,
  itemClassName = "pl-4 basis-[85%] sm:basis-[45%] lg:basis-[31%] xl:basis-[32%] min-[1920px]:!basis-1/3",
}: ShelfCarouselProps<T>) {
  return (
    <Carousel
      opts={{
        align: "start",
        loop: false,
      }}
      className="w-full"
    >
      {/* Header Row: Title and Navigation Buttons */}
      <div className="flex justify-between items-end mb-6">
        <h2 className="font-nike-heading text-[1.5rem] leading-[1.2] font-medium tracking-tight">
          {title}
        </h2>
        <div className="flex gap-2">
          <CarouselPrevious className="static translate-y-0 h-12 w-12 bg-secondary hover:bg-zinc-200 border-none" />
          <CarouselNext className="static translate-y-0 h-12 w-12 bg-secondary hover:bg-zinc-200 border-none" />
        </div>
      </div>

      {/* Carousel Viewport */}
      <CarouselContent className="-ml-3 no-scrollbar">
        {items.map((item, index) => (
          <CarouselItem key={index} className={itemClassName}>
            {renderItem(item, index)}
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}

export default ShelfCarousel;
