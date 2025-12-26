"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const clients = [
  { id: "samsung", name: "삼성전자", logo: "/images/clients/samsung.png" },
  { id: "lg", name: "LG", logo: "/images/clients/lg.png" },
  { id: "sk", name: "SK", logo: "/images/clients/sk.png" },
  { id: "hanwha", name: "한화 에어로스페이스", logo: "/images/clients/hanwha.png" },
  { id: "toray", name: "도레이첨단소재", logo: "/images/clients/toray.png" },
  { id: "heller", name: "Heller", logo: "/images/clients/heller.png" },
  { id: "ts2020", name: "한국교통안전공단", logo: "/images/clients/ts2020.png" },
];

// 무한 스크롤을 위해 배열을 복제
const duplicatedClients = [...clients, ...clients, ...clients];

export function ClientsSection() {
  return (
    <section className="overflow-hidden bg-gray-50 py-16">
      <div className="mx-auto max-w-[1400px] px-8 lg:px-12">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center text-sm font-medium uppercase tracking-[0.2em] text-gray-400"
        >
          Trusted by Industry Leaders
        </motion.p>
      </div>

      {/* Infinite Scroll Container */}
      <div className="relative">
        {/* Gradient Masks */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-gray-50 to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-gray-50 to-transparent" />

        {/* Scrolling Content */}
        <motion.div
          className="flex items-center gap-16"
          animate={{
            x: [0, -2000],
          }}
          transition={{
            x: {
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            },
          }}
        >
          {duplicatedClients.map((client, index) => (
            <div
              key={`${client.id}-${index}`}
              className="flex shrink-0 items-center justify-center px-4"
            >
              <div className="relative h-12 w-32 transition-all duration-300 hover:scale-110">
                <Image
                  src={client.logo}
                  alt={client.name}
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
