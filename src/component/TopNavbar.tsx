"use client";

import React from "react";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import Link from "next/link";

const menuItems = [
  { label: "Personnel", href: "/personnel" },
  { label: "Device", href: "/device" },
  { label: "Attendance", href: "/attendance" },
  { label: "Access Control", href: "/access-control" },
  { label: "Payroll", href: "/payroll" },
  { label: "Meeting", href: "/meeting" },
  { label: "MTD", href: "/mtd" },
  { label: "System", href: "/system" },
];

const TopNavbar = () => {
  const pathname = usePathname();

  return (
    <div className="bg-gradient-to-r from-cyan-500 to-blue-700 text-white">
      <div className="flex items-center justify-between px-6">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            <span className="text-black">ZK</span>Teco
          </Link>

          {/* <nav className="flex gap-6 text-sm">
            {menuItems.map((item) => {
              const isActive = pathname.startsWith(item.href);

              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={clsx(
                    "rounded px-3 py-2 transition-all hover:bg-white/20",
                    isActive && "bg-white/20 font-medium",
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav> */}
          <nav className="flex gap-8">
            {[
              "Personnel",
              "Device",
              "Attendance",
              "Access Control",
              "Payroll",
              "Meeting",
              "MTD",
              "System",
            ].map((item) => {
              const href =
                item === "Access Control"
                  ? "/access-control"
                  : `/${item.toLowerCase()}`;
              const isActive = pathname.startsWith(href);

              return (
                <Link
                  key={item}
                  href={href}
                  className={clsx(
                    "relative px-6 py-6 text-sm font-medium transition-all duration-300",
                    // Active State
                    isActive
                      ? "bg-[#306485] text-white"
                      : "text-black/70 hover:bg-[#306485]/60 hover:text-white",
                  )}
                >
                  {item}

                  {/* Active Indicator Triangle */}
                  {isActive && (
                    <div className="absolute -bottom-0 left-1/2 -translate-x-1/2">
                      <div className="h-0 w-0 border-r-[14px] border-b-[14px] border-l-[14px] border-r-transparent border-b-gray-100 border-l-transparent" />
                    </div>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="rounded bg-red-500 px-2 py-1 text-xs font-medium">
            60
          </div>
          <Link href="/signin">
            <div className="h-9 w-9 rounded-full border-2 border-white bg-gray-400 shadow-md"></div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TopNavbar;
