"use client";

import React from "react";
import Link from "next/link";
import { Globe, ChevronDown } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/atoms";

const footerLinks = [
  {
    title: "Resources",
    links: [
      { text: "Find A Store", href: "https://www.nike.com/vn/retail" },
      { text: "Become A Member", href: "https://www.nike.com/vn/register" },
      {
        text: "Running Shoe Finder",
        href: "https://www.nike.com/vn/running/shoe-finder",
      },
      { text: "Nike Coaching", href: "https://www.nike.com/vn/coaching" },
      {
        text: "Send Us Feedback",
        href: "https://www.nike.com/vn#site-feedback",
      },
    ],
  },
  {
    title: "Help",
    links: [
      { text: "Get Help", href: "https://www.nike.com/vn/help" },
      { text: "Order Status", href: "https://www.nike.com/orders/details/" },
      {
        text: "Delivery",
        href: "https://www.nike.com/vn/help/a/shipping-delivery-gs",
      },
      {
        text: "Returns",
        href: "https://www.nike.com/vn/help/a/returns-policy-gs",
      },
      {
        text: "Payment Options",
        href: "https://www.nike.com/vn/help/a/payment-options-gs",
      },
      { text: "Contact Us", href: "https://www.nike.com/vn/help/#contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { text: "About Nike", href: "http://about.nike.com/" },
      { text: "News", href: "https://about.nike.com/en-GB/newsroom" },
      { text: "Careers", href: "https://careers.nike.com/" },
      { text: "Investors", href: "http://investors.nike.com/" },
      {
        text: "Sustainability",
        href: "https://www.nike.com/vn/sustainability",
      },
      { text: "Impact", href: "https://about.nike.com/en-GB/impact" },
      { text: "Report a Concern", href: "https://speakup.nike.com" },
    ],
  },
];

const bottomLinks = [
  {
    text: "Terms of Sale",
    href: "https://www.eshopworld.com/shoppers/help/retailer/nike/terms-and-conditions-of-sale-en/",
  },
  {
    text: "Terms of Use",
    href: "https://agreementservice.svs.nike.com/vn/en_gb/rest/agreement?agreementType=termsOfUse",
  },
  {
    text: "Nike Privacy Policy",
    href: "https://agreementservice.svs.nike.com/rest/agreement/privacypolicy/en/VN/default/redirect",
  },
  {
    text: "Privacy Settings",
    href: "https://www.nike.com/vn/guest/settings/privacy",
  },
];

const guideLinks = [
  { text: "Nike Air", href: "https://www.nike.com/air" },
  { text: "Nike Air Force 1", href: "https://www.nike.com/air-force-1" },
  { text: "Nike Air Max", href: "https://www.nike.com/air-max" },
  { text: "Nike FlyEase", href: "https://www.nike.com/flyease" },
  { text: "Nike Flyknit", href: "https://www.nike.com/flyknit" },
  { text: "Nike Flyleather", href: "https://www.nike.com/flyleather" },
  { text: "Nike Free", href: "https://www.nike.com/free" },
  {
    text: "Nike Joyride",
    href: "https://www.nike.com/us/en_us/c/innovation/joyride",
  },
  { text: "Nike Pegasus", href: "https://www.nike.com/pegasus" },
  { text: "Nike React", href: "https://www.nike.com/react" },
  { text: "Nike Vaporfly", href: "https://www.nike.com/running/vaporfly" },
  { text: "Nike Zoom Fly", href: "https://www.nike.com/running/zoom-fly" },
  { text: "Nike ZoomX", href: "https://www.nike.com/zoomx" },
];

const Footer = () => {
  return (
    <footer className="bg-background container-nike lg:px-12 px-6!">
      <div className="border-t border-accent md:pt-10 pt-9 pb-12">
        {/* Desktop View: Grid */}
        <div className="hidden md:grid grid-cols-4 gap-space-8 mb-space-10">
          <div className="col-span-3 grid grid-cols-3 gap-space-3">
            {footerLinks.map((section) => (
              <div key={section.title} className="flex flex-col gap-space-3">
                <h4 className="font-nike-body-medium text-nike-black text-sm mb-3">
                  {section.title}
                </h4>
                <ul className="flex flex-col gap-3">
                  {section.links.map((link) => (
                    <li key={link.text}>
                      <Link
                        href={link.href}
                        className="font-nike-body-medium text-sm text-muted-foreground hover:text-nike-black transition-colors"
                      >
                        {link.text}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex justify-end">
            <button className="flex items-center gap-2 nike-body text-sm text-nike-black hover:text-muted-foreground transition-colors cursor-pointer self-start">
              <Globe size={18} />
              <span className="font-medium">Vietnam</span>
            </button>
          </div>
        </div>

        {/* Mobile View: Accordion */}
        <div className="md:hidden">
          <Accordion className="w-full">
            {footerLinks.map((section, idx) => (
              <AccordionItem
                key={section.title}
                value={`item-${idx}`}
                className="border-accent"
              >
                <AccordionTrigger className="nike-body-medium text-nike-black uppercase py-space-4 hover:no-underline text-sm">
                  {section.title}
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="flex flex-col gap-space-4 pb-space-4">
                    {section.links.map((link) => (
                      <li key={link.text}>
                        <Link
                          href={link.href}
                          className="font-nike-body-medium text-sm text-muted-foreground hover:text-nike-black transition-colors block"
                        >
                          {link.text}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="md:mt-space-8  border-t border-accent md:py-0 py-4">
            <button className="flex items-center gap-2 nike-body text-sm text-nike-black hover:text-muted-foreground transition-colors cursor-pointer">
              <Globe size={18} />
              <span className="font-medium">Vietnam</span>
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center pt-space-6 gap-space-4">
          <ul className="flex md:flex-row flex-col gap-2.5">
            {/* Guides Dropdown (Desktop) or Accordion/Details (Mobile) */}
            <li>
              <div className="flex flex-wrap items-center gap-space-4">
                <span className="font-nike-body-medium text-sm text-muted-foreground">
                  © {new Date().getFullYear()} Nike, Inc. All rights reserved
                </span>
              </div>
            </li>
            <li className="relative group">
              <div className="flex items-center gap-1 cursor-pointer">
                <span className="font-nike-body-medium text-sm text-muted-foreground group-hover:text-nike-black transition-colors">
                  Guides
                </span>
                <ChevronDown
                  size={14}
                  className="text-muted-foreground group-hover:text-nike-black transition-colors"
                />
              </div>

              {/* Guides Dropdown Menu */}
              <div className="absolute bottom-full left-0 mb-2 hidden group-hover:block bg-background border border-accent shadow-lg rounded-sm min-w-[200px] z-50 p-space-4">
                <ul className="flex flex-col gap-space-2 text-nowrap">
                  {guideLinks.map((link) => (
                    <li key={link.text}>
                      <Link
                        href={link.href}
                        className="font-nike-body-medium text-sm text-muted-foreground hover:text-nike-black transition-colors block no-underline py-1"
                      >
                        {link.text}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>

            {bottomLinks.map((link) => (
              <li key={link.text}>
                <Link
                  href={link.href}
                  className="font-nike-body-medium text-sm text-muted-foreground hover:text-nike-black transition-colors whitespace-nowrap"
                >
                  {link.text}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
