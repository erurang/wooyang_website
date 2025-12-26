"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const businesses = [
  {
    key: "industrial-hose",
    href: "/products/industrial-hose",
    image: "/images/products/industrial-hose.png",
    number: "01",
  },
  {
    key: "medical-hose",
    href: "/products/medical-hose",
    image: "/images/products/medical-hose.png",
    number: "02",
  },
  {
    key: "industrial-fiber",
    href: "/products/industrial-fiber",
    image: "/images/products/industrial-fiber.png",
    number: "03",
  },
  {
    key: "engineering-plastic",
    href: "/products/engineering-plastic",
    image: "/images/products/engineering-plastic.png",
    number: "04",
  },
  {
    key: "industrial-belt",
    href: "/products/industrial-belt",
    image: "/images/products/industrial-belt.png",
    number: "05",
  },
  {
    key: "cable-pod",
    href: "/products/cable-pod",
    image: "/images/products/cable-pod.png",
    number: "06",
  },
  {
    key: "cfrp",
    href: "/products/cfrp",
    image: "/images/products/cfrp.png",
    number: "07",
  },
  {
    key: "composite",
    href: "/products/composite",
    image: "/images/products/composite.png",
    number: "08",
  },
] as const;

export function BusinessSection() {
  const t = useTranslations("products");

  return (
    <section className="bg-white py-32">
      {/* Section Header */}
      <div className="mx-auto max-w-[1400px] px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-gray-400">
            Business Areas
          </p>
          <h2 className="mt-4 text-4xl font-bold text-gray-900 lg:text-6xl">
            {t("title")}
          </h2>
          <p className="mt-4 text-lg text-gray-500">{t("subtitle")}</p>
        </motion.div>

        {/* Business Cards Grid - 8 items */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {businesses.map((business, index) => (
            <motion.div
              key={business.key}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
            >
              <Link
                href={business.href}
                className="group relative block aspect-[3/4] overflow-hidden rounded-2xl bg-gray-100"
              >
                {/* Background Image */}
                <Image
                  src={business.image}
                  alt={business.key}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Bottom Gradient for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-between p-6">
                  {/* Number */}
                  <span className="text-sm font-medium text-white/60">
                    {business.number}
                  </span>

                  {/* Title & Description */}
                  <div>
                    <h3 className="text-lg font-bold text-white lg:text-xl">
                      {t(`categories.${business.key}.name`)}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-white/70">
                      {t(`categories.${business.key}.description`)}
                    </p>

                    {/* Arrow */}
                    <div className="mt-4 flex items-center gap-1 text-white">
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-8 py-3 text-base font-medium text-gray-700 transition-all hover:border-primary hover:text-primary"
          >
            <span>전체 제품 보기</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
