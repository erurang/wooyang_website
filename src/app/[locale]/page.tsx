import { HeroSection } from "@/components/home/HeroSection";
import { ClientsSection } from "@/components/home/ClientsSection";
import { BusinessSection } from "@/components/home/BusinessSection";
import { ValueSection } from "@/components/home/ValueSection";
import { CTASection } from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ClientsSection />
      <BusinessSection />
      <ValueSection />
      <CTASection />
    </>
  );
}
