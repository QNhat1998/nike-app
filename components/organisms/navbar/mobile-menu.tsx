"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  ChevronLeft,
  HelpCircle,
  ShoppingBag,
  Package,
  MapPin,
  Menu,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  Button,
  JordanLogo,
} from "@/components/atoms";
import navigationData from "@/data/navigation-data.json";
import { AnimatePresence, motion } from "framer-motion";

// Type definitions to match navigation data
interface MenuItem {
  label: string;
  href: string;
}

interface MenuSection {
  title: string;
  items: MenuItem[];
  hasSubSection?: boolean;
  subTitle?: string;
  subItems?: MenuItem[];
}

interface CategoryData {
  sections: MenuSection[];
}

type MainView = "main";

interface CategoryView {
  type: "category";
  id: string;
  label: string;
  data: CategoryData;
}

interface SectionView {
  type: "section";
  title: string;
  items: MenuItem[];
  hasSubSection?: boolean;
  subTitle?: string;
  subItems?: MenuItem[];
}

type StackItem = MainView | CategoryView | SectionView;

const CATEGORIES: { id: string; label: string; data: CategoryData }[] = [
  {
    id: "new",
    label: "New & Featured",
    data: (navigationData as unknown as { megaMenuData: CategoryData })
      .megaMenuData,
  },
  {
    id: "men",
    label: "Men",
    data: (navigationData as unknown as { menMenuData: CategoryData })
      .menMenuData,
  },
  {
    id: "women",
    label: "Women",
    data: (navigationData as unknown as { womenMenuData: CategoryData })
      .womenMenuData,
  },
  {
    id: "kids",
    label: "Kids",
    data: (navigationData as unknown as { kidsMenuData: CategoryData })
      .kidsMenuData,
  },
  {
    id: "sale",
    label: "Sale",
    data: (navigationData as unknown as { saleMenuData: CategoryData })
      .saleMenuData,
  },
];

const UTILITY_LINKS = [
  { label: "Help", icon: <HelpCircle className="w-6 h-6" />, href: "#" },
  { label: "Bag", icon: <ShoppingBag className="w-6 h-6" />, href: "#" },
  { label: "Orders", icon: <Package className="w-6 h-6" />, href: "#" },
  { label: "Find a Store", icon: <MapPin className="w-6 h-6" />, href: "#" },
];

export const MobileMenu = () => {
  // Navigation stack
  const [stack, setStack] = useState<StackItem[]>(["main"]);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = back

  const currentView = stack[stack.length - 1];

  const goBack = () => {
    if (stack.length > 1) {
      setDirection(-1);
      setStack(stack.slice(0, -1));
    }
  };

  const pushView = (item: StackItem) => {
    setDirection(1);
    setStack([...stack, item]);
  };

  const resetMenu = () => {
    setDirection(-1);
    setStack(["main"]);
  };

  const FONT_STACK =
    "'Helvetica Now Display Medium', Helvetica, Arial, sans-serif";

  const renderMainView = () => (
    <div className="flex flex-col pt-4 pb-6" style={{ fontFamily: FONT_STACK }}>
      <div className="flex flex-col">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => pushView({ type: "category", ...cat })}
            className="flex items-center justify-between font-medium text-nike-black leading-[1.2] text-left py-2 pr-6 pl-[30px] hover:bg-zinc-50 transition-colors text-2xl"
          >
            {cat.label}
            <ChevronRight className="w-7 h-7 stroke-[1.2px]" />
          </button>
        ))}
        <Link
          href="#"
          className="font-medium text-nike-black leading-[1.2] py-2 pr-6 pl-[30px] hover:bg-zinc-50 transition-colors text-2xl"
        >
          Download Nike App
        </Link>
      </div>

      <div className="mt-10 flex items-center gap-3 px-[30px]">
        <div className="w-7 h-7 flex items-center justify-center">
          <JordanLogo className="w-full h-full text-nike-black" />
        </div>
        <span className="text-[16px] font-medium text-nike-black">Jordan</span>
      </div>

      <div className="py-12 px-9">
        <p className="text-muted-foreground text-xl">
          Become a Nike Member for the best products, inspiration and stories in
          sport.{" "}
          <Link
            href="#"
            className="text-nike-black font-medium underline underline-offset-2"
          >
            Learn more
          </Link>
        </p>
        <div className="flex gap-2 mt-6">
          <Button className="rounded-full px-4 py-1.5 h-auto text-[15px] bg-nike-black text-white hover:bg-nike-black/80 transition-colors">
            Join Us
          </Button>
          <Button
            variant="outline"
            className="rounded-full px-4 py-1.5 h-auto border-zinc-300 text-[15px] hover:bg-zinc-100 transition-colors"
          >
            Sign In
          </Button>
        </div>
      </div>

      <div className="mt-12 flex flex-col pt-2 border-t border-zinc-100">
        {UTILITY_LINKS.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="flex items-center gap-4 text-[16px] font-medium text-nike-black py-2 pr-6 pl-[30px] hover:bg-zinc-50 transition-colors"
          >
            <span className="text-nike-black">{link.icon}</span>
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );

  const renderCategoryView = (view: CategoryView) => {
    const data = view.data;
    return (
      <div
        className="flex flex-col pt-4 pb-6"
        style={{ fontFamily: FONT_STACK }}
      >
        <h2 className="font-medium text-nike-black mb-3 py-2 pr-6 pl-[30px] text-[1.5rem] leading-[1.2]">
          {view.label}
        </h2>
        <div className="flex flex-col">
          {data.sections.map((section) => (
            <button
              key={section.title}
              onClick={() =>
                pushView({
                  type: "section",
                  title: section.title,
                  items: section.items,
                  subTitle: section.subTitle,
                  subItems: section.subItems,
                  hasSubSection: section.hasSubSection,
                })
              }
              className="flex items-center justify-between font-medium text-muted-foreground hover:text-nike-black leading-normal text-left transition-colors py-2 pr-6 pl-[30px] hover:bg-zinc-50 text-base"
            >
              {section.title}
              <ChevronRight className="w-5 h-5 stroke-[1.2px]" />
            </button>
          ))}
        </div>
      </div>
    );
  };

  const renderSectionView = (view: SectionView) => (
    <div
      className="flex flex-col pt-4 pb-6 h-full overflow-y-auto"
      style={{ fontFamily: FONT_STACK }}
    >
      <h2 className="font-medium text-nike-black mb-6 pl-[30px] text-[1.5rem] leading-[1.2]">
        {view.title}
      </h2>
      <div className="flex flex-col mb-10">
        {view.items.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="font-medium text-muted-foreground hover:text-nike-black transition-colors py-2 pr-6 pl-[30px] hover:bg-zinc-50 block text-base leading-normal"
          >
            {item.label}
          </Link>
        ))}
      </div>

      {view.hasSubSection && (
        <>
          <h3 className="font-medium text-nike-black mb-6 mt-4 pl-[30px] text-[1.5rem] leading-[1.2]">
            {view.subTitle}
          </h3>
          <div className="flex flex-col pb-10">
            {view?.subItems?.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="font-medium text-muted-foreground hover:text-nike-black transition-colors py-2 pr-6 pl-[30px] hover:bg-zinc-50 block text-xl leading-normal"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );

  const getActiveView = () => {
    if (currentView === "main") return renderMainView();
    if (typeof currentView === "object") {
      if (currentView.type === "category")
        return renderCategoryView(currentView);
      if (currentView.type === "section") return renderSectionView(currentView);
    }
    return null;
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? "100%" : "-100%",
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? "100%" : "-100%",
      opacity: 0,
    }),
  };

  return (
    <Sheet onOpenChange={(open) => !open && resetMenu()}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden hover:bg-muted rounded-full w-9 h-9 flex items-center justify-center p-0"
        >
          <Menu className="w-6 h-6 text-nike-black" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="flex flex-col p-0 w-[320px] max-w-none bg-white border-none shadow-xl overflow-hidden"
      >
        {/* Navigation Header with Back and Close */}
        <div className="flex items-center justify-between h-[60px] px-6 sticky top-0 bg-white z-20 w-full shrink-0">
          <div className="flex-1">
            {stack.length > 1 && (
              <button
                onClick={goBack}
                className="p-1 -ml-1 hover:bg-zinc-100 rounded-full transition-colors flex items-center gap-2 group"
              >
                <ChevronLeft className="w-8 h-8 text-nike-black" />
              </button>
            )}
          </div>
          <div className="w-10"></div>
        </div>

        <div className="flex-1 relative overflow-hidden flex flex-col font-medium">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={stack.length}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              className="absolute inset-0 overflow-y-auto no-scrollbar flex flex-col"
            >
              {getActiveView()}
            </motion.div>
          </AnimatePresence>
        </div>
      </SheetContent>
    </Sheet>
  );
};
