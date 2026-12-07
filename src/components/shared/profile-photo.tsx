'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { BlobBackdrop } from '@/components/shared/blob-backdrop';
import { cn } from '@/lib/utils';

interface ProfilePhotoProps {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
  blobClassName?: string;
  blobSrc?: string;
  photoDelay?: number;
  animation?: 'default' | 'about';
}

export function ProfilePhoto({
  src,
  alt,
  priority,
  className,
  blobClassName,
  blobSrc,
  photoDelay = 0,
  animation = 'default',
}: ProfilePhotoProps) {
  const shouldReduceMotion = useReducedMotion();

  // ABOUT ANIMATION
  if (animation === 'about') {
    return (
      <div className={cn('relative', className)}>
        {/* WATERCOLOR: RIGHT TO LEFT */}
        <motion.div
          className='absolute inset-0'
          initial={
            shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 35 }
          }
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 1.4,
            delay: photoDelay,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <BlobBackdrop
            src={blobSrc}
            className={cn('inset-x-0 bottom-0 top-8', blobClassName)}
          />
        </motion.div>

        {/* PHOTO: LEFT TO RIGHT */}
        <motion.div
          className='relative z-10'
          initial={
            shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -35 }
          }
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 1.4,
            delay: photoDelay,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <Image
            src={src}
            alt={alt}
            width={900}
            height={1125}
            priority={priority}
            className='h-auto w-full object-contain object-bottom'
          />
        </motion.div>
      </div>
    );
  }

  // DEFAULT ANIMATION (HERO)
  return (
    <motion.div
      className={cn('relative', className)}
      initial={
        shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }
      }
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: 1.4,
        delay: shouldReduceMotion ? 0 : 0.35,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <BlobBackdrop
        className={cn('left-[-5%] right-[-25%] bottom-0 top-30', blobClassName)}
      />

      <Image
        src={src}
        alt={alt}
        width={900}
        height={1125}
        priority={priority}
        className='relative z-10 h-auto w-full object-contain object-bottom'
      />
    </motion.div>
  );
}
