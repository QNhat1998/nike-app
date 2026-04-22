"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ShelfCarousel } from "@/components/molecules";
import { AspectRatio } from "@/components/atoms/aspect-ratio";
import homeData from "@/data/home-data.json";

const { freshTonesData } = homeData;

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("vi-VN").format(amount) + "₫";
};

export const FreshTonesSection = () => {
  return (
    <section className="w-full py-16 bg-white overflow-hidden">
      <div className="container-nike">
        <ShelfCarousel
          title={freshTonesData.title}
          items={freshTonesData.items}
          renderItem={(item) => (
            <Link href={item.pdpUrl} className="group block w-full">
              <AspectRatio
                ratio={1}
                className="bg-zinc-100 overflow-hidden mb-4"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  quality={100}
                  unoptimized
                  className="object-cover"
                />
              </AspectRatio>
              <div className="flex flex-col space-y-1">
                <h3 className="nike-body-medium font-bold text-nike-black">
                  {item.title}
                </h3>
                <p className="nike-body-medium text-zinc-500">
                  {item.subtitle}
                </p>
                <p className="nike-body-medium font-bold text-nike-black mt-2">
                  {formatCurrency(item.price)}
                </p>
              </div>
            </Link>
          )}
        />
      </div>
    </section>
  );
};

export default FreshTonesSection;
