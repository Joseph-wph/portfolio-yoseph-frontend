'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { Section } from '@/components/shared/section';
import { SectionHeading } from '@/components/shared/section-heading';
import { ContactForm } from '@/components/sections/contact-form';
import { ASSETS } from '@/config/assets';
import { contactSection } from '@/config/content';

export function ContactSection() {
  const shouldReduceMotion = useReducedMotion();

  const headingVariants = shouldReduceMotion
    ? {
        hidden: { opacity: 1, x: 0 },
        visible: { opacity: 1, x: 0 },
      }
    : {
        hidden: { opacity: 0, x: -40 },
        visible: {
          opacity: 1,
          x: 0,
          transition: {
            duration: 1,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        },
      };

  const previewsContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.25,
        delayChildren: shouldReduceMotion ? 0 : 0.4,
      },
    },
  };

  const previewVariants = [
    {
      hidden: { opacity: 0, x: -35 },
      visible: { opacity: 1, x: 0 },
    },
    {
      hidden: { opacity: 0, y: 35 },
      visible: { opacity: 1, y: 0 },
    },
    {
      hidden: { opacity: 0, x: 35 },
      visible: { opacity: 1, x: 0 },
    },
  ];

  const formVariants = shouldReduceMotion
    ? {
        hidden: { opacity: 1, y: 0 },
        visible: { opacity: 1, y: 0 },
      }
    : {
        hidden: { opacity: 0, y: 35 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 1,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        },
      };

  const characterVariants = shouldReduceMotion
    ? {
        hidden: { opacity: 1 },
        visible: { opacity: 1 },
      }
    : {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            duration: 0.8,
            delay: 1,
            ease: 'easeOut' as const,
          },
        },
      };

  return (
    <Section id='contact' className='pb-16 md:pb-24'>
      <div className='grid items-end gap-10 lg:grid-cols-2 lg:gap-16'>
        {/* HEADING + PORTFOLIO PREVIEWS */}
        <div className='space-y-6 lg:-translate-y-80'>
          <motion.div
            variants={headingVariants}
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView='visible'
            viewport={{ once: true, amount: 0.3 }}
          >
            <SectionHeading
              title={contactSection.title}
              highlight={contactSection.highlight}
              description={contactSection.description}
              align='left'
              className='[&_h2]:text-3xl [&_p]:max-w-xs'
            />
          </motion.div>

          <motion.ul
            className='grid max-w-md grid-cols-3 gap-3'
            variants={previewsContainerVariants}
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView='visible'
            viewport={{ once: true, amount: 0.2 }}
          >
            {ASSETS.contact.previews.map((src, i) => (
              <motion.li
                key={src}
                variants={
                  shouldReduceMotion
                    ? {
                        hidden: { opacity: 1, x: 0, y: 0 },
                        visible: { opacity: 1, x: 0, y: 0 },
                      }
                    : previewVariants[i]
                }
                transition={{
                  duration: 0.9,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className='relative aspect-square overflow-hidden rounded-md bg-primary-2'
              >
                <Image
                  src={src}
                  alt=''
                  fill
                  sizes='150px'
                  className='object-cover'
                />
              </motion.li>
            ))}
          </motion.ul>
        </div>

        {/* FORM + CHARACTER */}
        <motion.div
          className='relative mx-auto mt-40 w-full max-w-xl lg:mt-24 lg:max-w-none'
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView='visible'
          viewport={{ once: true, amount: 0.15 }}
        >
          {/* FORM CARD */}
          <motion.div
            className='relative z-10 rounded-3xl border border-primary-2 bg-primary-3 p-6 pt-24 shadow-lg shadow-primary-2/40 md:p-8'
            variants={formVariants}
          >
            <ContactForm />
          </motion.div>

          {/* CHARACTER */}
          <motion.div
            className='pointer-events-none absolute top-0 left-1/2 z-20 flex -translate-x-1/2 translate-y-[-84%] justify-center lg:-top-59 lg:left-auto lg:right-30 lg:translate-x-0 lg:translate-y-0'
            variants={characterVariants}
          >
            <Image
              src={ASSETS.contact.character}
              alt=''
              width={400}
              height={400}
              className='size-55 object-contain lg:size-65'
            />
          </motion.div>
        </motion.div>
      </div>
    </Section>
  );
}
