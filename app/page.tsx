import Image from "next/image";
import { home } from "@/content/home";
import { Hero } from "@/components/home/Hero";
import { Welcome } from "@/components/home/Welcome";
import { ServicesSection } from "@/components/home/ServicesSection";
import { AboutSection } from "@/components/home/AboutSection";
import { CtaStrip } from "@/components/home/CtaStrip";
import { WhySection } from "@/components/home/WhySection";
import { CharterSection } from "@/components/home/CharterSection";
import { TeamSection } from "@/components/home/TeamSection";
import { Testimonials } from "@/components/home/Testimonials";
import { ContactSection } from "@/components/home/ContactSection";
import { Videos } from "@/components/home/Videos";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Welcome />
      <ServicesSection />
      <AboutSection />
      <CtaStrip />
      <WhySection />
      <CharterSection />
      <TeamSection />
      <Testimonials />
      <div aria-hidden className="pointer-events-none relative hidden h-40 overflow-hidden xl:block">
        <Image src={home.shapes.left.src} alt="" width={home.shapes.left.width} height={home.shapes.left.height} className="absolute -bottom-40 start-0 w-40 opacity-60" />
        <Image src={home.shapes.right.src} alt="" width={home.shapes.right.width} height={home.shapes.right.height} className="absolute -bottom-40 end-0 w-40 opacity-60" />
      </div>
      <ContactSection />
      <Videos />
    </>
  );
}
