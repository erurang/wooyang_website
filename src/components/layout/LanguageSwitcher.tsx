"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { Globe } from "lucide-react";

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const toggleLocale = () => {
    const newLocale = locale === "ko" ? "en" : "ko";
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <button
      onClick={toggleLocale}
      className="flex items-center gap-1.5 rounded-full border border-gray-200 px-3 py-1.5 text-body-sm font-medium text-gray-600 transition-colors hover:border-primary hover:text-primary"
    >
      <Globe className="h-4 w-4" />
      <span>{locale === "ko" ? "EN" : "KO"}</span>
    </button>
  );
}
