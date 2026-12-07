'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/shared/reveal';
import { Section } from '@/components/shared/section';
import { SectionHeading } from '@/components/shared/section-heading';
import { TestimonialCard } from '@/components/shared/testimonial-card';
import { Button } from '@/components/ui/button';
import { testimonialSection, testimonials } from '@/config/content';

export function TestimonialSection() {
  const trackRef = useRef<HTMLUListElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [isMobile, setIsMobile] = useState(false);

  // DETECT MOBILE SCREEN
  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)');

    const updateScreen = () => {
      setIsMobile(mediaQuery.matches);
    };

    updateScreen();

    mediaQuery.addEventListener('change', updateScreen);

    return () => {
      mediaQuery.removeEventListener('change', updateScreen);
    };
  }, []);

  // SLIDER NAVIGATION
  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;

    track.scrollBy({
      left: direction * ((card?.offsetWidth ?? track.clientWidth) + gap),
      behavior: 'smooth',
    });
  };

  // CARD ENTRANCE ANIMATION
  const getCardInitial = (index: number) => {
    if (shouldReduceMotion) {
      return { opacity: 1, x: 0, y: 0 };
    }

    // MOBILE: ALL CARDS MOVE UPWARD
    if (isMobile) {
      return { opacity: 0, x: 0, y: 35 };
    }

    // DESKTOP: DIRECTIONAL ANIMATION
    if (index === 0) return { opacity: 0, x: -35, y: 0 };
    if (index === 1) return { opacity: 0, x: 0, y: 35 };

    return { opacity: 0, x: 35, y: 0 };
  };

  return (
    <Section id='testimonials'>
      {/* SECTION HEADING */}
      <Reveal>
        <SectionHeading {...testimonialSection} />
      </Reveal>

      {/* TESTIMONIAL SLIDER */}
      <div className='mt-10'>
        <ul
          ref={trackRef}
          className='no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto px-1 pb-6 pt-1'
        >
          {testimonials.map((item, index) => (
            <motion.li
              key={index}
              className='shrink-0 basis-full snap-start md:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-3rem)/3)]'
              initial={getCardInitial(index)}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{
                once: true,
                amount: 0.3,
              }}
              transition={{
                duration: 1,
                delay: shouldReduceMotion
                  ? 0
                  : isMobile
                    ? 0.1
                    : 0.2 + index * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <TestimonialCard {...item} />
            </motion.li>
          ))}
        </ul>

        {/* SLIDER BUTTONS */}
        <div className='flex justify-center gap-3'>
          <Button
            variant='outline'
            size='icon'
            aria-label='Previous testimonial'
            onClick={() => scrollByCard(-1)}
          >
            <ArrowLeft className='size-4' />
          </Button>

          <Button
            variant='outline'
            size='icon'
            aria-label='Next testimonial'
            onClick={() => scrollByCard(1)}
          >
            <ArrowRight className='size-4' />
          </Button>
        </div>
      </div>
    </Section>
  );
}
