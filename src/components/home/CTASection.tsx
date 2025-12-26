"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  const t = useTranslations("cta");
  const tFooter = useTranslations("footer");

  return (
    <section className="relative overflow-hidden bg-slate-900 py-32">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute -right-1/4 top-0 h-[600px] w-[600px] rounded-full bg-blue-600 opacity-10 blur-[150px]" />
        <div className="absolute -left-1/4 bottom-0 h-[400px] w-[400px] rounded-full bg-cyan-500 opacity-10 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-400">
              Contact Us
            </p>
            <h2 className="mt-4 text-4xl font-bold leading-tight text-white lg:text-5xl">
              {t("title")}
            </h2>
            <p className="mt-6 text-lg text-gray-400">
              {t("subtitle")}
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-slate-900 transition-all hover:bg-gray-100"
              >
                {t("button")}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-8 py-4 text-base font-semibold text-white transition-all hover:bg-white/10"
              >
                제품 살펴보기
              </Link>
            </div>
          </motion.div>

          {/* Right Content - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="rounded-2xl bg-white/5 p-8 backdrop-blur-sm lg:p-12"
          >
            <h3 className="text-xl font-bold text-white">연락처</h3>

            <div className="mt-8 space-y-6">
              <div>
                <p className="text-sm text-gray-500">전화</p>
                <a
                  href="tel:+82-54-476-3100"
                  className="mt-1 text-lg font-medium text-white transition-colors hover:text-blue-400"
                >
                  {tFooter("phone")}
                </a>
              </div>

              <div>
                <p className="text-sm text-gray-500">팩스</p>
                <p className="mt-1 text-lg font-medium text-white">
                  {tFooter("fax")}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">이메일</p>
                <a
                  href="mailto:info@iwooyang.com"
                  className="mt-1 text-lg font-medium text-white transition-colors hover:text-blue-400"
                >
                  {tFooter("email")}
                </a>
              </div>

              <div>
                <p className="text-sm text-gray-500">주소</p>
                <p className="mt-1 text-lg font-medium text-white">
                  {tFooter("address")}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
