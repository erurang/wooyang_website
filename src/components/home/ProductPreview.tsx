"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";
import { ArrowRight, Cylinder, Cable, Cpu, Layers, Cog, Wind, CircleDot, Thermometer } from "lucide-react";

const categories = [
  { key: "industrial-hose", icon: Cylinder, href: "/products/industrial-hose" },
  { key: "medical-hose", icon: Cable, href: "/products/medical-hose" },
  { key: "cable-pod", icon: Cpu, href: "/products/cable-pod" },
  { key: "industrial-fiber", icon: Layers, href: "/products/industrial-fiber" },
  { key: "engineering-plastic", icon: Cog, href: "/products/engineering-plastic" },
  { key: "bellows", icon: Wind, href: "/products/bellows" },
  { key: "silicone-gasket", icon: CircleDot, href: "/products/silicone-gasket" },
  { key: "cool-pipe", icon: Thermometer, href: "/products/cool-pipe" },
] as const;

export function ProductPreview() {
  const t = useTranslations("products");

  return (
    <section className="section-padding bg-white">
      <Container>
        <div className="text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-heading-2 font-bold text-gray-900 lg:text-heading-1"
          >
            {t("title")}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-body-lg text-gray-600"
          >
            {t("subtitle")}
          </motion.p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <Link
                  href={category.href}
                  className="group flex flex-col rounded-2xl border border-gray-100 bg-white p-6 transition-all hover:border-primary-200 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-heading-4 font-semibold text-gray-900">
                    {t(`categories.${category.key}.name`)}
                  </h3>
                  <p className="mt-2 flex-1 text-body-sm text-gray-500">
                    {t(`categories.${category.key}.description`)}
                  </p>
                  <div className="mt-4 flex items-center text-body-sm font-medium text-primary">
                    <span>자세히 보기</span>
                    <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
