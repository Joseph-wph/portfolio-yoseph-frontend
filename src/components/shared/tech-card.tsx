import Image from 'next/image';
import type { TechItem } from '@/types';

export function TechCard({ name, type, logo }: TechItem) {
  return (
    <div className='flex items-center gap-4 rounded-lg border border-primary-1 bg-white px-5 py-4 md:px-4 md:py-3'>
      <Image
        src={logo}
        alt=''
        width={64}
        height={64}
        className='size-14 shrink-0 object-contain md:size-9'
      />
      <div className='min-w-0'>
        <p className='truncate text-base font-bold text-neutral-900 md:text-sm'>
          {name}
        </p>
        <p className='truncate text-sm text-neutral-700 md:text-xs md:text-neutral-600'>
          {type}
        </p>
      </div>
    </div>
  );
}
