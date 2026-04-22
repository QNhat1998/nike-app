"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Search, Heart, ShoppingBag, X, User as UserIcon } from "lucide-react";
import { Button, NikeLogo } from "@/components/atoms";
import { cn } from "@/lib/utils";
import { InputField } from "@/components/molecules/input-field";
import { motion, AnimatePresence } from "framer-motion";
import navigationData from "@/data/navigation-data.json";
import { MobileMenu } from "./mobile-menu";

interface MegaMenuItem {
  label: string;
  href: string;
}

interface MegaMenuSection {
  title: string;
  items: MegaMenuItem[];
  hasSubSection?: boolean;
  subTitle?: string;
  subItems?: MegaMenuItem[];
}

interface MegaMenuData {
  sections: MegaMenuSection[];
}

const {
  megaMenuData,
  menMenuData,
  womenMenuData,
  kidsMenuData,
  saleMenuData,
} = navigationData as unknown as {
  megaMenuData: MegaMenuData;
  menMenuData: MegaMenuData;
  womenMenuData: MegaMenuData;
  kidsMenuData: MegaMenuData;
  saleMenuData: MegaMenuData;
};

const POPULAR_TERMS = ["Air Force 1", "Jordan", "Air Max", "Blazer"];

export const MainNav = () => {
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  // Helper to determine which menu data to show
  const getMenuData = (): MegaMenuData | null => {
    switch (activeMenu) {
      case "New & Featured":
        return megaMenuData;
      case "Men":
        return menMenuData;
      case "Women":
        return womenMenuData;
      case "Kids":
        return kidsMenuData;
      case "Sale":
        return saleMenuData;
      default:
        return null;
    }
  };

  const currentMenu = getMenuData();

  // Disable scroll when search or mega menu is active
  useEffect(() => {
    if (isSearchActive || activeMenu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isSearchActive, activeMenu]);

  return (
    <>
      <header className="w-full h-[60px] flex justify-center items-center bg-white relative z-30">
        <div className="container-nike flex justify-between items-center h-full relative">
          {/* Main Logo */}
          <div className="shrink-0">
            <Link
              href="/"
              className="w-[59px] h-[59px] flex items-center justify-center text-nike-black"
            >
              <NikeLogo className="w-full h-full hover:opacity-70 transition-opacity cursor-pointer scale-[1.3]" />
            </Link>
          </div>

          {/* Navigation Links */}
          <nav
            className="hidden lg:flex gap-space-6 absolute left-1/2 -translate-x-1/2 h-full"
            onMouseLeave={() => setActiveMenu(null)}
          >
            {["New & Featured", "Men", "Women", "Kids", "Sale"].map((link) => (
              <div
                key={link}
                className="flex items-center h-full"
                onMouseEnter={() => setActiveMenu(link)}
              >
                <Link
                  href={link === "New & Featured" ? "/" : `/${link.toLowerCase()}`}
                  className="nike-body-medium flex items-center border-b-2 border-transparent hover:border-nike-black transition-all"
                >
                  {link}
                </Link>
              </div>
            ))}
          </nav>

          {/* Action Controls */}
          <div className="flex items-center gap-[4px] md:gap-space-1">
            {/* Desktop Search */}
            <div
              onClick={() => setIsSearchActive(true)}
              className="hidden lg:block w-[168px] hover:bg-accent-hover transition-all cursor-pointer rounded-full"
            >
              <InputField
                placeholder="Search"
                leftIcon={<Search className="w-5 h-5" />}
                className="h-10 pointer-events-none"
                readOnly
              />
            </div>

            {/* Mobile Search Icon */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden hover:bg-muted rounded-full w-9 h-9 flex items-center justify-center"
              onClick={() => setIsSearchActive(true)}
            >
              <Search size={22} className="text-nike-black" />
            </Button>

            {/* User Icon (Mobile) */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden hover:bg-muted rounded-full w-9 h-9 flex items-center justify-center"
            >
              <UserIcon size={24} className="text-nike-black" />
            </Button>

            {/* Favorite Icon (Desktop) */}
            <Button
              variant="ghost"
              size="icon"
              className="hidden lg:flex hover:bg-muted rounded-full w-9 h-9 items-center justify-center"
            >
              <Heart size={24} className="size-6 text-nike-black" />
            </Button>

            {/* Bag Icon (Both) */}
            <Button
              variant="ghost"
              size="icon"
              className="hover:bg-muted rounded-full w-9 h-9 flex items-center justify-center"
            >
              <ShoppingBag size={24} className="size-6 text-nike-black" />
            </Button>

            {/* Mobile Menu Trigger */}
            <MobileMenu />
          </div>
        </div>

        {/* Mega Menu Overlay - Properly Nested & Dynamic */}
        <AnimatePresence mode="wait">
          {currentMenu && (
            <motion.div
              key={activeMenu}
              initial={{ maxHeight: 0, opacity: 0 }}
              animate={{ maxHeight: 800, opacity: 1 }}
              exit={{ maxHeight: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="absolute inset-x-0 top-full bg-white z-40 overflow-hidden flex justify-center pb-12 border-t border-zinc-100 shadow-sm"
              onMouseEnter={() => setActiveMenu(activeMenu)}
            >
              <div className="flex w-full px-12 justify-center max-w-[1920px]">
                {currentMenu.sections.map((section) => (
                  <div
                    key={section.title}
                    className="nav-column px-3 flex-1 max-w-[214px] min-w-[134px]"
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1, duration: 0.3 }}
                      className="pt-9 pb-3"
                    >
                      <h3 className="font-nike-body-medium text-[0.875rem] font-medium leading-normal text-nike-black">
                        {section.title}
                      </h3>
                    </motion.div>
                    <ul className="flex flex-col space-y-2">
                      {section.items.map((item, iIdx) => (
                        <motion.li
                          key={item.label}
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            delay: 0.15 + iIdx * 0.02,
                            duration: 0.2,
                          }}
                        >
                          <Link
                            href={item.href}
                            className="text-xs font-nike-body-medium text-muted-foreground hover:text-nike-black transition-colors duration-200 block font-medium"
                          >
                            {item.label}
                          </Link>
                        </motion.li>
                      ))}
                    </ul>

                    {/* Sub-section support (e.g., for Kids) */}
                    {"hasSubSection" in section && section.hasSubSection && (
                      <div className="mt-8">
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3, duration: 0.3 }}
                          className="pb-3"
                        >
                          <h3 className="font-nike-body-medium text-[0.875rem] font-medium leading-normal text-nike-black">
                            {section.subTitle}
                          </h3>
                        </motion.div>
                        <ul className="flex flex-col space-y-2">
                          {section.subItems?.map((subItem, siIdx) => (
                            <motion.li
                              key={subItem.label}
                              initial={{ opacity: 0, y: 5 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                delay: 0.35 + siIdx * 0.02,
                                duration: 0.2,
                              }}
                            >
                              <Link
                                href={subItem.href}
                                className="text-xs font-nike-body-medium text-muted-foreground hover:text-nike-black transition-colors duration-200 block font-medium"
                              >
                                {subItem.label}
                              </Link>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Nike Search Overlay - Following HTML Structure */}
      <div
        className={cn(
          "fixed inset-0 z-120 transition-all duration-300 ease-in-out flex flex-col pointer-events-none",
          isSearchActive
            ? "opacity-100 visible translate-x-0"
            : "opacity-0 invisible translate-x-full",
        )}
      >
        {/* White Background Container for Header + Suggestions */}
        <div className="bg-white pointer-events-auto flex flex-col w-full shadow-lg">
          {/* gn-search-bar Top Bar */}
          <div className="w-full h-[60px] px-12 grid grid-cols-[20%_60%_20%] items-center">
            {/* bar-swoosh-container */}
            <div className="flex items-center">
              <Link href="/">
                <svg width="64" height="22" viewBox="0 0 64 22" fill="none">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M17.7277 12.1511C15.999 12.598 14.4241 12.8196 13.0469 12.8196C11.3396 12.8196 9.94617 12.4728 8.97074 11.7793C4.02962 8.28845 8.54956 0.885548 9.06118 0.0629324C6.88551 2.37923 4.65235 4.80341 2.89851 7.44593C-0.0575023 11.9597 -0.812655 16.2475 0.910825 18.906C2.23896 20.9642 4.40042 22 7.37517 22C10.0146 22 13.2975 21.1832 17.1928 19.5559L64 0.0173385L63.9981 0L17.7277 12.1511Z"
                    fill="#111111"
                  />
                </svg>
              </Link>
            </div>

            {/* bar-input-container */}
            <div className="flex justify-center">
              <div className="w-full">
                <InputField
                  autoFocus={isSearchActive}
                  placeholder="Search"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  leftIcon={<Search className="w-6 h-6 stroke-[1.5px]" />}
                  rightIcon={
                    searchValue ? (
                      <button
                        onClick={() => setSearchValue("")}
                        className="hover:opacity-70 transition-opacity"
                      >
                        <X className="w-6 h-6 stroke-[1.5px]" />
                      </button>
                    ) : null
                  }
                  className="h-10"
                />
              </div>
            </div>

            {/* bar-cancel-container */}
            <div className="flex justify-end">
              <button
                onClick={() => setIsSearchActive(false)}
                className="text-base font-medium hover:text-muted-foreground transition-colors shrink-0"
              >
                Cancel
              </button>
            </div>
          </div>

          {/* bar-search-results-tray */}
          <div className="overflow-y-auto">
            <div className="py-space-6 grid grid-cols-10">
              <div className="col-[3/9] min-h-[324px] [@media(max-width:1200px)]:min-h-[80vh]">
                <p className="text-muted-foreground text-sm font-medium mb-space-4">
                  Popular Search Terms
                </p>
                <div className="flex flex-wrap gap-space-2">
                  {POPULAR_TERMS.map((term) => (
                    <Link
                      key={term}
                      href={`/search?q=${encodeURIComponent(term.toLowerCase())}`}
                      className="px-space-5 py-space-2 bg-muted rounded-full text-base font-medium hover:bg-accent-hover transition-colors capitalize inline-block"
                    >
                      {term}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* This allows clicking the remaining area to close Search */}
        <div
          className="flex-1 pointer-events-auto"
          onClick={() => setIsSearchActive(false)}
        />
      </div>

      {/* Scrim / Backdrop */}
      {isSearchActive && (
        <div
          className="fixed inset-0 bg-black/50 z-115"
          onClick={() => setIsSearchActive(false)}
        />
      )}
    </>
  );
};
