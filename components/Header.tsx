"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import {
  HiHome,
  HiShoppingBag,
  HiHeart,
  HiBars3,
  HiXMark,
  HiSparkles,
} from "react-icons/hi2";

const navItems = [
  { href: "/", label: "Home", icon: HiHome },
  { href: "/shop", label: "Shop", icon: HiShoppingBag },
  { href: "/about", label: "About", icon: HiHeart },
] as const;

export default function Header() {
  const { totalItems, toggleCart } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinkClass =
    "inline-flex items-center gap-2 text-sm font-semibold text-rose-700/80 transition-colors hover:text-fuchsia-600 dark:text-rose-200/80 dark:hover:text-fuchsia-300";

  const mobileLinkClass =
    "flex items-center gap-3 text-base font-semibold text-rose-900 dark:text-rose-50 hover:text-fuchsia-600 dark:hover:text-fuchsia-300 transition-colors";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-rose-200/60 bg-white/75 backdrop-blur-xl dark:border-rose-900/40 dark:bg-slate-950/75 shadow-sm shadow-rose-100/50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative h-10 w-28 group-hover:scale-105 transition-transform duration-300">
            <Image
              src="/images/logo.png"
              alt="Tibet Beauty Logo"
              fill
              className="object-contain filter drop-shadow-md"
              sizes="112px"
            />
          </div>
          <span className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-rose-500 dark:text-rose-300">
            <HiSparkles className="h-3.5 w-3.5" aria-hidden />
            beauty
          </span>
        </Link>

        <nav className="hidden md:flex md:items-center md:gap-8">
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} className={navLinkClass}>
              <Icon className="h-4 w-4 shrink-0" aria-hidden />
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleCart}
            aria-label={`Shopping bag${totalItems > 0 ? `, ${totalItems} items` : ""}`}
            className="relative rounded-lg p-2 text-rose-700/80 transition-colors hover:bg-rose-50 hover:text-fuchsia-600 dark:text-rose-200/80 dark:hover:bg-rose-950/50 dark:hover:text-fuchsia-300"
          >
            <HiShoppingBag className="h-6 w-6" aria-hidden />
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-fuchsia-500 text-[10px] font-bold text-white shadow-md">
                {totalItems}
              </span>
            )}
          </button>

          <button
            type="button"
            className="rounded-lg p-2 text-rose-700 transition-colors hover:bg-rose-50 dark:text-rose-200 dark:hover:bg-rose-950/50 md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <HiXMark className="h-6 w-6" aria-hidden />
            ) : (
              <HiBars3 className="h-6 w-6" aria-hidden />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <nav
          className="md:hidden border-t border-rose-200/60 dark:border-rose-900/40 bg-white dark:bg-slate-950 px-6 py-4 space-y-3"
          aria-label="Mobile"
        >
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={mobileLinkClass}
            >
              <Icon className="h-5 w-5 shrink-0 text-fuchsia-500 dark:text-fuchsia-400" aria-hidden />
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
