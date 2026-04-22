"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ShelfCarousel } from "@/components/molecules";
import { AspectRatio } from "@/components/atoms/aspect-ratio";
import homeData from "@/data/home-data.json";

const { shopBySport } = homeData;

export const ShopBySport = () => {
  return (
    <section className="w-full py-16 bg-white overflow-hidden">
      <div className="container-nike">
        <ShelfCarousel
          title={shopBySport.title}
          items={shopBySport.items}
          renderItem={(item) => (
            <Link href={item.link} className="block">
              <AspectRatio ratio={0.8} className="bg-zinc-100 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-ou"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </AspectRatio>
              <h3 className="font-nike-heading text-2xl font-medium mt-9 text-nike-black">
                {item.title}
              </h3>
            </Link>
          )}
        />
      </div>
    </section>
  );
};

export default ShopBySport;
