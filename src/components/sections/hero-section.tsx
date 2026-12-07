'use client';

import { motion, useReducedMotion } from 'motion/react';
import { Container } from '@/components/shared/container';
import { ProfilePhoto } from '@/components/shared/profile-photo';
import { StatCard } from '@/components/shared/stat-card';
import { ASSETS } from '@/config/assets';
import { siteConfig, stats } from '@/config/content';

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  const cardInitial = (index: number) => {
    if (shouldReduceMotion) return { opacity: 1, x: 0, y: 0 };

    if (index === 0) return { opacity: 0, x: -24, y: 0 };
    if (index === 1) return { opacity: 0, x: 0, y: 24 };

    return { opacity: 0, x: 24, y: 0 };
  };

  return (
    <section
      id='home'
      className='relative overflow-hidden bg-primary-3 pt-24 md:pt-0'
    >
      <Container className='grid items-center gap-8 md:min-h-160 md:grid-cols-2 lg:min-h-190'>
        {/* LEFT CONTENT */}
        <div className='space-y-6 md:py-24'>
          {/* TEXT ANIMATION */}
          <motion.div
            initial={
              shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }
            }
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1.2,
              delay: shouldReduceMotion ? 0 : 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className='space-y-3'>
              <p className='text-sm font-medium text-primary-1 md:text-base'>
                {siteConfig.role}
              </p>

              <h1 className='text-5xl font-bold leading-[1.05] text-neutral-900 md:text-6xl lg:text-7xl'>
                {siteConfig.name.split(' ').map((word) => (
                  <span key={word} className='block'>
                    {word}
                  </span>
                ))}
              </h1>

              <p className='max-w-md pt-2 text-sm leading-7 text-neutral-700 md:text-base md:leading-8'>
                {siteConfig.heroDescription}
              </p>
            </div>
          </motion.div>

          {/* STAT CARDS ANIMATION */}
          <div className='flex flex-wrap gap-3 md:gap-4'>
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={cardInitial(index)}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{
                  duration: 1.1,
                  delay: shouldReduceMotion ? 0 : 1.0 + index * 0.3,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <StatCard {...stat} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* PROFILE PHOTO + BLOB */}
        <ProfilePhoto
          src={ASSETS.profile.hero}
          alt={siteConfig.name}
          priority
          className='mx-auto w-full max-w-sm self-end md:max-w-120 lg:max-w-137.5'
          blobSrc='/images/profile/hero1.png'
          blobClassName='scale-[1.3] lg:-right-10'
        />
      </Container>
    </section>
  );
}
