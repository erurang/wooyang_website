"use client";

import { motion } from "framer-motion";
import { Shield, Zap, Users, Award } from "lucide-react";

const values = [
  {
    icon: Shield,
    title: "신뢰성",
    titleEn: "Reliability",
    description: "30년 이상의 기술력과 경험으로 검증된 품질을 제공합니다.",
  },
  {
    icon: Zap,
    title: "혁신",
    titleEn: "Innovation",
    description: "끊임없는 R&D 투자로 산업의 미래를 선도합니다.",
  },
  {
    icon: Users,
    title: "파트너십",
    titleEn: "Partnership",
    description: "500개 이상의 기업과 함께 성장하는 파트너입니다.",
  },
  {
    icon: Award,
    title: "품질",
    titleEn: "Quality",
    description: "국제 인증을 획득한 최고 수준의 품질 시스템.",
  },
];

export function ValueSection() {
  return (
    <section className="bg-gray-50 py-32">
      <div className="mx-auto max-w-[1400px] px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 max-w-2xl"
        >
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-gray-400">
            Our Values
          </p>
          <h2 className="mt-4 text-4xl font-bold text-gray-900 lg:text-5xl">
            지속가능한 미래를 위한<br />
            <span className="text-primary">우양의 약속</span>
          </h2>
          <p className="mt-6 text-lg text-gray-600">
            고객의 성공이 곧 우리의 성공입니다. 최고의 품질과 서비스로 산업 발전에 기여합니다.
          </p>
        </motion.div>

        {/* Values Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <div className="rounded-2xl bg-white p-8 shadow-sm transition-shadow hover:shadow-lg">
                  {/* Icon */}
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <Icon className="h-7 w-7" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900">
                    {value.title}
                  </h3>
                  <p className="text-sm text-gray-400">{value.titleEn}</p>

                  {/* Description */}
                  <p className="mt-4 text-gray-600">{value.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
