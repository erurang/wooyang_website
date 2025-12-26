"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

// 슬라이드별 데이터 (이미지 + 텍스트)
const slides = [
  {
    id: 1,
    image: "/images/hero/company.jpeg",
    gradient: "from-slate-900/70 via-slate-900/50 to-blue-900/70",
    label: "Since 1994",
    title: "현장의 문제 해결사\n복합 신소재 전문 기업",
    subtitle:
      "30년간 축적된 기술력과 노하우로\n고객 맞춤형 원스톱 솔루션을 제공합니다",
  },
  {
    id: 2,
    image: "/images/hero/aircraft.png",
    gradient: "from-slate-900/70 via-slate-900/50 to-cyan-900/70",
    label: "Aerospace & Defense",
    title: "항공·방산 분야\nAPU 엔진 호스 개발",
    subtitle:
      "KF-21 T-50 전투기 등 국내 항공기에 적용되는\n고성능 특수 호스를 개발·공급합니다",
  },
  {
    id: 3,
    image: "/images/hero/reflow.png",
    gradient: "from-slate-900/70 via-slate-900/50 to-violet-900/70",
    label: "Semiconductor Equipment",
    title: "반도체 리플로우 장비\n클린룸 솔루션",
    subtitle:
      "리플로우 장비용 쿨파이프, 가스켓, 호스 및\n무분진 클린케이블을 공급합니다",
  },
  {
    id: 4,
    image: "/images/hero/hose.png",
    gradient: "from-slate-900/70 via-slate-900/50 to-indigo-900/70",
    label: "Industrial Solutions",
    title: "다양한 산업 환경에\n최적화된 호스 솔루션",
    subtitle:
      "고온용, 내화학, 정전기방지 등\n현장 요구사항에 맞춘 맞춤형 제품을 제공합니다",
  },
];

// 텍스트 애니메이션 variants
const textVariants = {
  enter: {
    y: 40,
    opacity: 0,
  },
  center: {
    y: 0,
    opacity: 1,
  },
  exit: {
    y: -40,
    opacity: 0,
  },
};

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // 자동 슬라이드 전환 (6초마다)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const scrollToNext = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  const currentContent = slides[currentSlide];

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Images with Crossfade Transition */}
      {slides.map((slide, index) => (
        <motion.div
          key={slide.id}
          initial={false}
          animate={{
            opacity: index === currentSlide ? 1 : 0,
            scale: index === currentSlide ? 1 : 1.05,
          }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0"
          style={{ zIndex: index === currentSlide ? 1 : 0 }}
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slide.image})` }}
          />

          {/* Gradient Overlay */}
          <div
            className={`absolute inset-0 bg-gradient-to-br ${slide.gradient}`}
          />
        </motion.div>
      ))}

      {/* Additional Dark Overlay for text readability */}
      <div className="absolute inset-0 z-[2] bg-black/20" />

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 z-[2] opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "100px 100px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-8">
        <div className="max-w-5xl text-center">
          {/* Animated Text Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial="enter"
              animate="center"
              exit="exit"
              className="space-y-6"
            >
              {/* Label */}
              <motion.p
                variants={textVariants}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="text-sm font-medium uppercase tracking-[0.3em] text-blue-300 lg:text-base"
              >
                {currentContent.label}
              </motion.p>

              {/* Main Title */}
              <motion.h1
                variants={textVariants}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                className="whitespace-pre-line text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-7xl"
              >
                {currentContent.title}
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                variants={textVariants}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                className="mx-auto max-w-2xl whitespace-pre-line text-base leading-relaxed text-white/80 md:text-lg lg:text-xl"
              >
                {currentContent.subtitle}
              </motion.p>
            </motion.div>
          </AnimatePresence>

          {/* Stats Row - 항상 표시 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-16 flex flex-wrap items-center justify-center gap-8 lg:gap-16"
          >
            <div className="text-center">
              <p className="text-3xl font-bold text-white lg:text-5xl">
                30<span className="text-blue-400">+</span>
              </p>
              <p className="mt-2 text-xs uppercase tracking-widest text-white/50 lg:text-sm">
                Years
              </p>
            </div>
            <div className="hidden h-12 w-px bg-white/20 sm:block" />
            <div className="text-center">
              <p className="text-3xl font-bold text-white lg:text-5xl">
                500<span className="text-blue-400">+</span>
              </p>
              <p className="mt-2 text-xs uppercase tracking-widest text-white/50 lg:text-sm">
                Partners
              </p>
            </div>
            <div className="hidden h-12 w-px bg-white/20 sm:block" />
            <div className="text-center">
              <p className="text-3xl font-bold text-white lg:text-5xl">
                1000<span className="text-blue-400">+</span>
              </p>
              <p className="mt-2 text-xs uppercase tracking-widest text-white/50 lg:text-sm">
                Products
              </p>
            </div>
            <div className="hidden h-12 w-px bg-white/20 sm:block" />
            <div className="text-center">
              <p className="text-2xl font-bold text-white lg:text-4xl">R&D</p>
              <p className="mt-2 text-xs uppercase tracking-widest text-white/50 lg:text-sm">
                기업부설연구소
              </p>
            </div>
          </motion.div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-32 left-1/2 flex -translate-x-1/2 gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "w-8 bg-white"
                  : "w-1.5 bg-white/40 hover:bg-white/60"
              }`}
            />
          ))}
        </div>

        {/* Scroll Indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          onClick={scrollToNext}
          className="absolute bottom-12 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-white/50 transition-colors hover:text-white"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown className="h-5 w-5" />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
}
