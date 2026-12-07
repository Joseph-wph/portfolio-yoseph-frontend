'use client';

import { motion, useReducedMotion } from 'motion/react';
import { ProjectCard } from '@/components/shared/project-card';
import { Section } from '@/components/shared/section';
import { SectionHeading } from '@/components/shared/section-heading';
import { projects, workSection } from '@/config/content';

export function WorkSection() {
  const shouldReduceMotion = useReducedMotion();

  const cardInitial = (index: number) => {
    if (shouldReduceMotion) {
      return { opacity: 1, x: 0, y: 0 };
    }

    if (index === 0) return { opacity: 0, x: -35, y: 0 };
    if (index === 1) return { opacity: 0, x: 0, y: 35 };

    return { opacity: 0, x: 35, y: 0 };
  };

  return (
    <Section tone='soft' id='work'>
      {/* SECTION HEADING */}
      <motion.div
        initial={
          shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
        }
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{
          duration: 1,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <SectionHeading {...workSection} />
      </motion.div>

      {/* PROJECT CARDS */}
      <div className='mx-auto mt-10 grid max-w-6xl gap-6 md:grid-cols-3'>
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={cardInitial(index)}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 1.1,
              delay: shouldReduceMotion ? 0 : 0.4 + index * 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <ProjectCard {...project} />
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
