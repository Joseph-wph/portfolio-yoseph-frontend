import { Footer } from '@/components/layout/footer';
import { Navbar } from '@/components/layout/navbar';
import { ContactSection } from '@/components/sections/contact-section';
import { FaqSection } from '@/components/sections/faq-section';
import { HeroSection } from '@/components/sections/hero-section';
import { TechSection } from '@/components/sections/tech-section';
import { TestimonialSection } from '@/components/sections/testimonial-section';
import { WorkSection } from '@/components/sections/work-section';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TechSection />
        <WorkSection />
        <TestimonialSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
