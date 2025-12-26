"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/about", key: "about" },
  { href: "/products", key: "products" },
  { href: "/technology", key: "technology" },
  { href: "/certification", key: "certification" },
  { href: "/news", key: "news" },
  { href: "/contact", key: "contact" },
] as const;

export function Header() {
  const t = useTranslations("nav");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed left-0 right-0 top-0 z-50 transition-all duration-500",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto max-w-[1400px] px-8 lg:px-12">
        <nav className="flex h-20 items-center justify-between lg:h-24">
          {/* Logo */}
          <Link
            href="/"
            className={cn(
              "text-xl font-bold tracking-tight transition-colors lg:text-2xl",
              isScrolled ? "text-gray-900" : "text-white"
            )}
          >
            WOOYANG
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-10 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className={cn(
                  "text-[15px] font-medium tracking-wide transition-colors hover:opacity-70",
                  isScrolled ? "text-gray-700" : "text-white/90"
                )}
              >
                {t(item.key)}
              </Link>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-6">
            <div className={cn(isScrolled ? "" : "[&_button]:!text-white [&_button]:!border-white/30")}>
              <LanguageSwitcher />
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={cn(
                "p-2 lg:hidden transition-colors",
                isScrolled ? "text-gray-900" : "text-white"
              )}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="absolute left-0 right-0 top-full bg-white shadow-lg lg:hidden">
            <div className="flex flex-col px-8 py-6">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="border-b border-gray-100 py-4 text-base font-medium text-gray-700 transition-colors hover:text-primary"
                >
                  {t(item.key)}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
