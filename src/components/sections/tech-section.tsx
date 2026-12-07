'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Section } from '@/components/shared/section';
import { SectionHeading } from '@/components/shared/section-heading';
import { TechCard } from '@/components/shared/tech-card';
import { techSection, techStack } from '@/config/content';

export function TechSection() {
  const shouldReduceMotion = useReducedMotion();
  const [columns, setColumns] = useState(1);

  // DETECT RESPONSIVE GRID COLUMNS
  useEffect(() => {
    const updateColumns = () => {
      if (window.innerWidth >= 1024) {
        setColumns(4);
      } else if (window.innerWidth >= 768) {
        setColumns(3);
      } else if (window.innerWidth >= 640) {
        setColumns(2);
      } else {
        setColumns(1);
      }
    };

    updateColumns();

    window.addEventListener('resize', updateColumns);

    return () => {
      window.removeEventListener('resize', updateColumns);
    };
  }, []);

  // GROUP TECH CARDS BY RESPONSIVE ROW
  const rows = Array.from(
    { length: Math.ceil(techStack.length / columns) },
    (_, index) => techStack.slice(index * columns, (index + 1) * columns)
  );

  // ROW ANIMATION
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.4,
      },
    },
  };

  const rowVariants = shouldReduceMotion
    ? {
        hidden: { opacity: 1, y: 0 },
        visible: { opacity: 1, y: 0 },
      }
    : {
        hidden: { opacity: 0, y: 30 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.9,
            ease: 'easeOut' as const,
          },
        },
      };

  return (
    <Section id='tech'>
      {/* SECTION HEADING */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{
          duration: 0.9,
          ease: 'easeOut',
        }}
      >
        <SectionHeading {...techSection} />
      </motion.div>

      {/* TECH STACK ROW ANIMATION */}
      <motion.div
        className='mx-auto mt-10 max-w-5xl space-y-3 lg:space-y-5'
        variants={containerVariants}
        initial={shouldReduceMotion ? false : 'hidden'}
        whileInView='visible'
        viewport={{ once: true, amount: 0.1 }}
      >
        {rows.map((row, rowIndex) => (
          <motion.div
            key={rowIndex}
            className='grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5'
            variants={rowVariants}
          >
            {row.map((tech) => (
              <TechCard key={tech.name} {...tech} />
            ))}
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
