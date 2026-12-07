'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import type { Project } from '@/types';

export function ProjectCard({ title, category, image, href, badge }: Project) {
  return (
    <article className='relative rounded-3xl border border-primary-2 bg-primary-3 p-4'>
      <span className='absolute left-0 top-4 z-10 rounded-r-md bg-primary-1 px-2.5 py-1 text-[11px] font-semibold text-white'>
        {badge}
      </span>

      {/* PORTFOLIO IMAGE WITH HOVER ZOOM */}
      <div className='relative aspect-4/3 overflow-hidden rounded-xl bg-primary-2'>
        <motion.div
          className='absolute inset-0'
          whileHover={{ scale: 1.06 }}
          transition={{
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <Image
            src={image}
            alt={title}
            fill
            sizes='(min-width: 768px) 33vw, 100vw'
            className='object-cover'
          />
        </motion.div>
      </div>

      <h3 className='mt-5 text-sm font-bold text-neutral-900 md:text-base'>
        {title}
      </h3>

      <div className='mt-2 flex items-center gap-3'>
        <span className='h-px flex-1 bg-neutral-800/70' />

        {/* PROJECT WEBSITE LINK */}
        <Link
          href={href}
          target='_blank'
          rel='noopener noreferrer'
          aria-label={`Visit ${title} website`}
          className='grid size-9 place-items-center rounded-full bg-primary-1 text-white transition-transform duration-300 hover:translate-x-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-1'
        >
          <ArrowRight className='size-4' aria-hidden />
        </Link>
      </div>

      <p className='mt-2 text-xs text-neutral-600'>{category}</p>
    </article>
  );
}
