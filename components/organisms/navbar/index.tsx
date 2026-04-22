"use client";

import React, { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { TopBar } from "./top-bar";
import { MainNav } from "./main-nav";
import { PromoBanner } from "./promo-banner";

export const Navbar = () => {
  const { scrollY } = useScroll();
  const [isRetracted, setIsRetracted] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    // Threshold for TopBar height (36px)
    if (latest > 36) {
      if (!isRetracted) setIsRetracted(true);
    } else {
      if (isRetracted) setIsRetracted(false);
    }
  });

  return (
    <div className="w-full sticky top-0 z-10 bg-white">
      {/* Top Bar - Retractable */}
      <motion.div
        initial={false}
        animate={{ 
          height: isRetracted ? 0 : "auto",
          opacity: isRetracted ? 0 : 1,
          y: isRetracted ? -36 : 0
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <TopBar />
      </motion.div>

      {/* Main Nav - Stays Sticky */}
      <MainNav />

      {/* Promo Banner - Retractable */}
      <motion.div
        initial={false}
        animate={{ 
          height: isRetracted ? 0 : "auto",
          opacity: isRetracted ? 0 : 1
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <PromoBanner />
      </motion.div>
    </div>
  );
};

export * from "./top-bar";
export * from "./main-nav";
export * from "./promo-banner";
