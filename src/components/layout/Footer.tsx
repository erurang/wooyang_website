"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const navItems = [
  { href: "/about", key: "about" },
  { href: "/products", key: "products" },
  { href: "/technology", key: "technology" },
  { href: "/certification", key: "certification" },
  { href: "/news", key: "news" },
  { href: "/contact", key: "contact" },
] as const;

export function Footer() {
  const t = useTranslations("nav");
  const tFooter = useTranslations("footer");

  return (
    <footer className="bg-gray-900">
      <div className="mx-auto max-w-[1400px] px-8 lg:px-12">
        {/* Main Footer */}
        <div className="grid gap-12 py-16 lg:grid-cols-4 lg:py-20">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link href="/" className="text-2xl font-bold text-white">
              우양신소재
            </Link>
            <p className="mt-4 max-w-md text-gray-400">
              1994년 창립 이래, 현장의 목소리에 귀 기울여<br />
              원스톱 솔루션이 가능한 복합 신소재 전문 회사
            </p>

            {/* Contact Info */}
            <div className="mt-8 space-y-2 text-sm text-gray-500">
              <p>{tFooter("address")}</p>
              <p>Tel: {tFooter("phone")} | Fax: {tFooter("fax")}</p>
              <p>Email: {tFooter("email")}</p>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-400">
              Company
            </h4>
            <ul className="mt-4 space-y-3">
              {navItems.slice(0, 3).map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="text-gray-300 transition-colors hover:text-white"
                  >
                    {t(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-400">
              Support
            </h4>
            <ul className="mt-4 space-y-3">
              {navItems.slice(3).map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="text-gray-300 transition-colors hover:text-white"
                  >
                    {t(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-gray-800 py-8 md:flex-row">
          <p className="text-sm text-gray-500">
            {tFooter("copyright")}
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-sm text-gray-500 hover:text-gray-300">
              개인정보처리방침
            </Link>
            <Link href="/terms" className="text-sm text-gray-500 hover:text-gray-300">
              이용약관
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
