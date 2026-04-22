"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar, Footer } from "@/components/organisms";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/atoms/dropdown-menu";
import { ChevronDown, ChevronUp, Check, Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

// --- Local Components ---

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("vi-VN").format(amount) + "₫";
};

const ProductCard = ({
  title,
  subtitle,
  image,
  price,
  originalPrice,
  discount,
  badge,
  href,
}: any) => (
  <div className="group relative w-full flex flex-col shrink-0">
    <div className="relative aspect-square w-full bg-[#f6f6f6] overflow-hidden">
      <Link href={href} className="block w-full h-full">
        <Image
          src={image}
          alt={title}
          fill
          className="object-contain transition-opacity duration-300 group-hover:opacity-80"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </Link>
    </div>
    <div className="pt-3 pb-0.5 min-h-[120px]">
      {badge && (
        <div className="text-[#9E3500] nike-label text-[16px] leading-normal mb-[-3px]">
          {badge}
        </div>
      )}
      <div className="mt-0.5">
        <Link
          href={href}
          className="block group-hover:opacity-70 transition-opacity"
        >
          <h3 className="text-nike-black nike-label text-[16px] leading-normal">
            {title}
          </h3>
          <p className="text-[#757575] nike-item text-[16px] leading-normal">
            {subtitle}
          </p>
        </Link>
      </div>
      <div className="mt-4 flex flex-wrap items-center">
        <div className="text-nike-black nike-label text-[16px] leading-normal pr-1.5">
          {formatCurrency(price)}
        </div>
        {originalPrice && originalPrice > price && (
          <>
            <div className="text-[#757575] nike-item text-[16px] leading-normal line-through pr-2 decoration-1">
              {formatCurrency(originalPrice)}
            </div>
            {discount && (
              <div className="text-[#00881e] nike-label text-[16px] leading-normal">
                {discount}% off
              </div>
            )}
          </>
        )}
      </div>
    </div>
  </div>
);

const FilterAccordion = ({
  title,
  children,
  count = 0,
  defaultOpen = true,
}: any) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div className="border-t border-[#e5e5e5] py-3 first:border-t-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full cursor-pointer group"
      >
        <span className="text-[16px] nike-label text-nike-black leading-normal">
          {title}
          {count > 0 && (
            <span className="ml-1 text-[#757575] font-normal">({count})</span>
          )}
        </span>
        {isOpen ? (
          <ChevronUp size={20} className="text-nike-black" />
        ) : (
          <ChevronDown size={20} className="text-nike-black" />
        )}
      </button>
      <div
        className={cn(
          "overflow-hidden transition-all duration-200",
          isOpen ? "max-h-[2000px] opacity-100 mt-1" : "max-h-0 opacity-0",
        )}
      >
        {children}
      </div>
    </div>
  );
};

const ShowMoreWrapper = ({ items, renderItem, limit = 4 }: any) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const visibleItems = isExpanded ? items : items.slice(0, limit);

  return (
    <div className="space-y-3 pb-4">
      {visibleItems.map(renderItem)}
      {items.length > limit && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-nike-black nike-label text-[16px] flex items-center gap-1 mt-3 hover:opacity-70 transition-opacity"
        >
          {isExpanded ? <Minus size={16} /> : <Plus size={16} />}
          {isExpanded ? "Less" : `+ More`}
        </button>
      )}
    </div>
  );
};

const CheckboxItem = ({ label, checked: initialChecked = false }: any) => {
  const [checked, setChecked] = useState(initialChecked);
  return (
    <label
      className="flex items-start gap-0 cursor-pointer group"
      onClick={() => setChecked(!checked)}
    >
      <div
        className={cn(
          "pseudo-checkbox w-[20px] h-[20px] shrink-0 border rounded-[4px] flex items-center justify-center mt-[2px] mr-[6px] transition-colors relative",
          checked
            ? "bg-black border-black"
            : "border-[#757575] group-hover:border-black",
        )}
      >
        {checked && <Check className="w-4 h-4 text-white stroke-[3px]" />}
      </div>
      <span
        className={cn(
          "text-[16px] nike-item leading-normal",
          checked
            ? "text-nike-black"
            : "text-nike-black group-hover:text-gray-500",
        )}
      >
        {label}
      </span>
    </label>
  );
};

const ProductWallHeader = ({
  title,
  count,
  showFilters,
  onToggleFilters,
}: {
  title: string;
  count: number;
  showFilters: boolean;
  onToggleFilters: () => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedSort, setSelectedSort] = useState("Featured");

  return (
    <div className="flex flex-wrap items-end pt-2 mb-4 w-full bg-white z-30">
      <div className="flex-1 min-w-0">
        <h1 className="nike-title block text-[24px] font-500 leading-[31.2px] h-[33.1875px] text-[rgb(17,17,17)] -mt-3">
          {title} <span className="text-[#757575] font-normal">({count})</span>
        </h1>
      </div>
      <nav className="inline-flex items-baseline gap-space-6">
        <button
          onClick={onToggleFilters}
          className="flex items-center bg-transparent group px-0 py-0 hover:opacity-70 transition-opacity cursor-pointer text-nike-black"
        >
          <span className="pr-2 text-[16px] nike-item leading-normal">
            {showFilters ? "Hide Filters" : "Show Filters"}
          </span>
          <svg
            aria-hidden="true"
            className="w-6 h-6 outline-none"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <path
              strokeWidth="1.5"
              d="M21 8.25H10m-5.25 0H3m0 7.5h10.75m5 0H21m-2.25 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zM7.5 6a2.25 2.25 0 100 4.5 2.25 2.25 0 000-4.5z"
            />
          </svg>
        </button>

        <DropdownMenu onOpenChange={setIsOpen}>
          <DropdownMenuTrigger className="flex items-center gap-1.5 px-1.5 py-0 bg-transparent text-[16px] outline-none hover:opacity-70 transition-opacity cursor-pointer nike-item leading-normal">
            <span className="text-nike-black">Sort By:</span>
            <span className="nike-label text-nike-black">{selectedSort}</span>
            {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-[180px] rounded-none shadow-lg border-none bg-white p-6 pb-2 z-50"
          >
            {["Featured", "Newest", "Price: High-Low", "Price: Low-High"].map(
              (option) => (
                <DropdownMenuItem
                  key={option}
                  onClick={() => setSelectedSort(option)}
                  className={cn(
                    "flex justify-end py-1 px-0 text-[16px] cursor-pointer rounded-none hover:bg-transparent transition-colors outline-none nike-item leading-normal",
                    selectedSort === option
                      ? "nike-label text-nike-black"
                      : "text-[#757575] hover:text-nike-black",
                  )}
                >
                  {option}
                </DropdownMenuItem>
              ),
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </nav>
    </div>
  );
};

// --- Data ---
const CATEGORIES = [
  "Shoes",
  "Tops & T-Shirts",
  "Hoodies & Sweatshirts",
  "Jackets",
  "Trousers & Tights",
  "Shorts",
  "Sports Bras",
  "Bodysuits",
  "Compression and Base Layer",
  "Tracksuits",
  "Skirts & Dresses",
  "Accessories & Equipment",
];

const RAW_DATA = [
  {
    groupKey: "vYJ9xBAU",
    copy: { title: "Jordan Trunner LX", subTitle: "Women's Shoes" },
    prices: {
      currentPrice: 3063000.0,
      initialPrice: 3829000.0,
      discountPercentage: 20,
    },
    colorwayImages: {
      squarishURL:
        "https://static.nike.com/a/images/t_default/u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/4852d54f-ec9c-4c19-a0c7-47f75e507b6a/WMNS+JORDAN+TRUNNER+LX.png",
    },
  },
  {
    groupKey: "43YfLxpv",
    copy: { title: "Nike V2K Run", subTitle: "Women's shoes" },
    prices: {
      currentPrice: 2815200.0,
      initialPrice: 3519000.0,
      discountPercentage: 20,
    },
    colorwayImages: {
      squarishURL:
        "https://static.nike.com/a/images/t_default/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/6bdcec5b-396c-4e6e-a96c-617206e53eca/W+NIKE+V2K+RUN.png",
    },
  },
  {
    groupKey: "U9gINXlF",
    copy: { title: "Nike Air Max Dn Roam", subTitle: "Men's Shoes" },
    prices: {
      currentPrice: 4223000.0,
      initialPrice: 5279000.0,
      discountPercentage: 20,
    },
    colorwayImages: {
      squarishURL:
        "https://static.nike.com/a/images/t_default/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/642513f7-b77e-4fa9-8bd4-022567000ca2/AIR+MAX+DN+ROAM.png",
    },
  },
];

const DEMO_PRODUCTS = Array(12)
  .fill(null)
  .map((_, idx) => ({
    ...RAW_DATA[idx % 3],
    id: String(idx + 1),
  }))
  .map((p) => ({
    id: p.id,
    title: p.copy.title,
    subtitle: p.copy.subTitle,
    image: p.colorwayImages.squarishURL,
    price: p.prices.currentPrice,
    originalPrice: p.prices.initialPrice,
    discount: p.prices.discountPercentage,
    href: "#",
  }));

// --- Main Page ---

export default function DemoProductsPage() {
  const [showFilters, setShowFilters] = useState(true);

  return (
    <main className="min-h-screen flex flex-col bg-white overflow-x-hidden">
      <Navbar />

      <div className="w-full max-w-[1920px] mx-auto relative px-12">
        <header className="sticky top-0 z-40 bg-white">
          <ProductWallHeader
            title="Sale"
            count={1840}
            showFilters={showFilters}
            onToggleFilters={() => setShowFilters(!showFilters)}
          />
        </header>

        <div className="flex pt-8 pb-12">
          {/* Sidebar */}
          <aside
            className={cn(
              "hidden min-[960px]:block shrink-0 sticky top-20 h-[calc(100vh-80px)] overflow-y-auto transition-all duration-300 ease-in-out pr-8 demo-scrollbar",
              showFilters
                ? "w-[260px] opacity-100 visible"
                : "w-0 opacity-0 invisible",
            )}
          >
            <div className="w-[192px] mb-10">
              <div className="flex flex-col">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat}
                    href="#"
                    className="text-[16px] nike-label leading-[1.35] text-nike-black pb-[10px] hover:text-gray-500 transition-colors"
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </div>

            <div className="w-[192px]">
              <FilterAccordion title="Gender">
                <div className="space-y-2 pb-4">
                  {["Men", "Women", "Unisex"].map((item) => (
                    <CheckboxItem key={item} label={item} />
                  ))}
                </div>
              </FilterAccordion>

              <FilterAccordion title="Kids">
                <div className="space-y-2 pb-4">
                  {["Boys", "Girls"].map((item) => (
                    <CheckboxItem key={item} label={item} />
                  ))}
                </div>
              </FilterAccordion>

              <FilterAccordion title="Shop By Price">
                <div className="space-y-2 pb-4">
                  {[
                    "Under 1,000,000₫",
                    "1,000,000₫ - 2,000,000₫",
                    "2,000,001₫ - 4,999,999₫",
                    "Over 5,000,000₫",
                  ].map((item) => (
                    <CheckboxItem key={item} label={item} />
                  ))}
                </div>
              </FilterAccordion>

              <FilterAccordion title="Sale & Offers" count={1}>
                <div className="space-y-2 pb-4">
                  <CheckboxItem label="Sale" checked={true} />
                </div>
              </FilterAccordion>

              <FilterAccordion title="Colour">
                <div className="grid grid-cols-3 gap-y-4 pb-4 px-1">
                  {[
                    { name: "Purple", color: "bg-purple-600" },
                    { name: "Black", color: "bg-black" },
                    { name: "Red", color: "bg-red-600" },
                    { name: "Orange", color: "bg-orange-500" },
                    { name: "Blue", color: "bg-blue-600" },
                    { name: "White", color: "bg-white border-gray-300" },
                    { name: "Brown", color: "bg-[#7B4B2A]" },
                    { name: "Green", color: "bg-green-600" },
                    { name: "Yellow", color: "bg-yellow-400" },
                    {
                      name: "Multi",
                      color:
                        "bg-gradient-to-tr from-red-500 via-green-500 to-blue-500",
                    },
                    { name: "Grey", color: "bg-gray-500" },
                    { name: "Pink", color: "bg-pink-400" },
                  ].map((c) => (
                    <button
                      key={c.name}
                      className="flex flex-col items-center gap-1 group"
                    >
                      <div
                        className={cn(
                          "w-7 h-7 rounded-full border border-gray-100 transition-transform group-hover:scale-110",
                          c.color,
                        )}
                      ></div>
                      <span className="text-[12px] nike-item text-nike-black">
                        {c.name}
                      </span>
                    </button>
                  ))}
                </div>
              </FilterAccordion>

              <FilterAccordion title="Brand">
                <ShowMoreWrapper
                  items={[
                    "Nike Sportswear",
                    "Jordan",
                    "NikeLab",
                    "ACG",
                    "Nike Pro",
                    "Nike",
                  ]}
                  renderItem={(item: string) => (
                    <CheckboxItem key={item} label={item} />
                  )}
                />
              </FilterAccordion>

              <FilterAccordion title="Sports">
                <ShowMoreWrapper
                  items={[
                    "Lifestyle",
                    "Running",
                    "Training & Gym",
                    "Basketball",
                    "Football",
                    "Yoga",
                    "Golf",
                    "Skateboarding",
                    "Tennis",
                  ]}
                  renderItem={(item: string) => (
                    <CheckboxItem key={item} label={item} />
                  )}
                />
              </FilterAccordion>

              <FilterAccordion title="Best For">
                <div className="space-y-2 pb-4">
                  {["Wet Weather Conditions", "Winter Wear"].map((item) => (
                    <CheckboxItem key={item} label={item} />
                  ))}
                </div>
              </FilterAccordion>

              <FilterAccordion title="Features">
                <ShowMoreWrapper
                  items={[
                    "Side vents",
                    "Reflective Design Details",
                    "Packable Hood",
                    "2-Way Zip",
                    "4-way stretch",
                    "Breathable",
                    "Waterproof",
                    "Pockets",
                  ]}
                  renderItem={(item: string) => (
                    <CheckboxItem key={item} label={item} />
                  )}
                />
              </FilterAccordion>

              <FilterAccordion title="Technology">
                <ShowMoreWrapper
                  items={[
                    "Nike ReactX",
                    "Nike EasyOn",
                    "Dri-FIT",
                    "Dri-FIT ADV",
                    "Nike Flyknit",
                    "Nike Air",
                    "Nike React",
                    "Nike Zoom Air",
                  ]}
                  renderItem={(item: string) => (
                    <CheckboxItem key={item} label={item} />
                  )}
                />
              </FilterAccordion>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1 transition-all duration-300 ease-in-out">
            <div className="grid grid-cols-2 min-[960px]:grid-cols-3 gap-y-12 gap-x-4 min-[960px]:pl-4">
              {DEMO_PRODUCTS.map((product) => (
                <div key={product.id}>
                  <ProductCard {...product} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />

      <style jsx global>{`
        .nike-title {
          font-family:
            "Helvetica Now Text Medium", Helvetica, Arial, sans-serif !important;
          letter-spacing: -0.02em;
        }
        .nike-label {
          font-family:
            "Helvetica Now Text Medium", Helvetica, Arial, sans-serif !important;
          font-weight: 500 !important;
          font-size: 1rem !important;
          line-height: 1.5 !important;
        }
        .nike-item {
          font-family:
            "Helvetica Now Text", Helvetica, Arial, sans-serif !important;
          font-weight: 400 !important;
          font-size: 1rem !important;
          line-height: 1.5 !important;
        }
        .demo-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .demo-scrollbar::-webkit-scrollbar-thumb {
          background: #e5e5e5;
          border-radius: 10px;
        }
        .demo-scrollbar:hover::-webkit-scrollbar-thumb {
          background: #cccccc;
        }
      `}</style>
    </main>
  );
}
