"use client";

import Link from "next/link";
import { JordanLogo } from "@/components/atoms";
import { useHoverIntent } from "@/hooks/use-hover-intent";

export const TopBar = () => {
  const { isHovered, onMouseEnter, onMouseLeave } = useHoverIntent(150);

  return (
    <div className="hidden lg:flex w-full bg-muted h-9 justify-center items-center border-b border-white">
      <div className="container-nike flex justify-between items-center text-xs">
        <div className="flex items-center">
          {/* Jordan Logo */}
          <Link href="/">
            <JordanLogo className="w-6 h-6 fill-current transition-opacity hover:opacity-70" />
          </Link>
        </div>
        <div className="flex gap-space-3 items-center h-full text-foreground">
          <Link
            href="#"
            className="text-xs nike-body-medium hover:text-muted-foreground"
          >
            Find a Store
          </Link>
          <span className="text-border h-3 w-px bg-border"></span>

          <div
            className="relative flex items-center h-full"
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
          >
            <p className="text-xs nike-body-medium hover:text-muted-foreground cursor-pointer">
              Help
            </p>
            <div
              className={`absolute top-6 right-0 w-60 bg-white p-space-3 z-60 transition-all duration-200 transform rounded-b-sm ${
                isHovered
                  ? "opacity-100 visible translate-y-0 pointer-events-auto"
                  : "opacity-0 invisible translate-y-1 pointer-events-none"
              }`}
            >
              <p className="text-base nike-body-medium mb-space-3 text-foreground uppercase tracking-tight">
                Help
              </p>
              <ul className="flex flex-col text-muted-foreground">
                {[
                  "Order Status",
                  "Dispatch and Delivery",
                  "Returns",
                  "Contact Us",
                  "Privacy Policy",
                  "Terms of Sale",
                  "Terms of Use",
                  "Send Us Feedback",
                ].map((item) => (
                  <li key={item}>
                    <Link href="#">
                      <p className="text-xs hover:text-foreground transition-colors nike-body-medium block pb-2">
                        {item}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <span className="text-border h-3 w-px bg-border"></span>
          <Link
            href="#"
            className="text-xs nike-body-medium hover:text-muted-foreground"
          >
            Join Us
          </Link>
          <span className="text-border h-3 w-px bg-border"></span>
          <Link
            href="#"
            className="text-xs nike-body-medium hover:text-muted-foreground"
          >
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};
