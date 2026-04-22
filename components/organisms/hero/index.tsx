"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import homeData from "@/data/home-data.json";

const heroData = homeData.heroData;

interface CTA {
  text: string;
  link: string;
}

interface SlideData {
  id: string;
  type: string;
  image: string;
  video?: string;
  subtitle: string;
  title: string;
  body: string;
  cta: CTA[];
}

const Hero = ({ data }: { data?: SlideData[] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // 1 for next, -1 for prev
  const [isPlaying, setIsPlaying] = useState(true);
  const slides = (data || heroData) as unknown as SlideData[];

  // Auto-play mirroring the Nike site's 7000ms delay
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [slides.length, isPlaying]);

  const handleNext = (): void => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = (): void => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const variants: Variants = {
    initial: (direction: number) => ({
      x: direction > 0 ? "100%" : direction < 0 ? "-100%" : 0,
      opacity: 0,
    }),
    animate: {
      x: 0,
      opacity: 1,
      transition: {
        x: {
          type: "spring" as const,
          stiffness: 100,
          damping: 20,
          duration: 0.8,
        },
        opacity: { duration: 0.8 },
      },
    },
    exit: (direction: number) => ({
      x: direction > 0 ? "-100%" : direction < 0 ? "100%" : 0,
      opacity: 0,
      transition: {
        x: {
          type: "spring" as const,
          stiffness: 100,
          damping: 20,
          duration: 0.8,
        },
        opacity: { duration: 0.8 },
      },
    }),
  };

  return (
    <section className="relative w-full overflow-hidden bg-nike-black group aspect-2/3 min-[600px]:aspect-72/35 min-[1440px]:h-[700px] min-[1440px]:aspect-auto min-[1600px]:h-[800px] min-[1880px]:h-[900px]">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={currentIndex}
          custom={direction}
          variants={variants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="absolute inset-0"
        >
          <div className="relative w-full h-full flex items-center justify-center bg-nike-black">
            {slides[currentIndex].type === "video" &&
            slides[currentIndex].video ? (
              <video
                key={slides[currentIndex].video}
                src={slides[currentIndex].video}
                poster={slides[currentIndex].image}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="w-full h-full object-cover object-center"
                aria-label="Looping video with no sound"
              />
            ) : (
              <div className="relative w-full h-full overflow-hidden flex items-center justify-center">
                <Image
                  src={slides[currentIndex].image}
                  alt={slides[currentIndex].title}
                  fill
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            )}
            {/* Subtle overlay for content readability */}
            <div className="absolute inset-0 bg-linear-to-t from-nike-black/40 via-transparent to-transparent" />
          </div>

          {/* Content Overlay */}
          <div className="absolute inset-0 flex flex-col justify-end px-6 pb-6 md:pb-28 md:left-[20%] md:w-[60%] items-start md:items-center text-left md:text-center text-nike-white z-10">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                delay: 0.3,
                duration: 0.8,
                ease: [0.25, 1, 0.5, 1],
              }}
              className="flex flex-col items-start md:items-center w-full"
            >
              <p className="nike-body-medium text-[1rem] font-medium leading-normal mb-2 tracking-wider">
                {slides[currentIndex].subtitle}
              </p>

              <h3 className="font-nike-display text-[2.5rem] md:text-[4.75rem] font-medium leading-[0.9] tracking-tighter transition-all">
                {slides[currentIndex].title}
              </h3>

              <p className="nike-body text-[1rem] mt-2 font-normal leading-normal opacity-90">
                {slides[currentIndex].body}
              </p>

              <div className="flex flex-wrap gap-3 md:gap-4 justify-start md:justify-center mt-4.5">
                {slides[currentIndex].cta.map((button, idx) => (
                  <Link
                    key={idx}
                    href={button.link}
                    className="nike-body-medium bg-nike-white text-nike-black px-4 py-1.5 rounded-lg text-base hover:bg-zinc-200 transition-all transform hover:scale-105"
                  >
                    {button.text}
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Control Group (Bottom Right) */}
      <div className="absolute bottom-6 right-6 flex items-center gap-4 z-50">
        {/* Play/Pause with Progress Ring */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsPlaying(!isPlaying);
          }}
          className="relative w-9 h-9 flex items-center justify-center bg-transparent text-white transition-colors duration-300 cursor-pointer"
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {/* Progress SVG Ring */}
          <svg
            className="absolute inset-0 w-full h-full -rotate-90"
            viewBox="0 0 36 36"
          >
            <circle
              cx="18"
              cy="18"
              r="16"
              fill="transparent"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="2"
            />
            {isPlaying && (
              <motion.circle
                cx="18"
                cy="18"
                r="16"
                fill="transparent"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="101"
                initial={{ strokeDashoffset: 101 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 7, ease: "linear", repeat: Infinity }}
                key={currentIndex}
              />
            )}
          </svg>
          {isPlaying ? (
            <Pause size={18} fill="white" className="relative z-10" />
          ) : (
            <Play size={18} fill="white" className="relative z-10 ml-0.5" />
          )}
        </button>

        {/* Prev/Next Buttons (Hidden on mobile) */}
        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            className="w-9 h-9 flex items-center justify-center bg-white text-black rounded-full opacity-70 hover:opacity-100 transition-opacity duration-300 cursor-pointer"
            aria-label="Previous"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            className="w-9 h-9 flex items-center justify-center bg-white text-black rounded-full opacity-70 hover:opacity-100 transition-opacity duration-300 cursor-pointer"
            aria-label="Next"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
