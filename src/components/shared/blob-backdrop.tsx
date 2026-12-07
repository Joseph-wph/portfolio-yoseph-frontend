import Image from 'next/image';
import { cn } from '@/lib/utils';

interface BlobBackdropProps {
  className?: string;
  src?: string;
}

export function BlobBackdrop({
  className,
  src = '/images/profile/hero1.png',
}: BlobBackdropProps) {
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute z-0 h-full w-full scale-[1.5]',
        className
      )}
    >
      <Image
        src={src}
        alt=''
        fill
        sizes='(max-width: 768px) 100vw, 50vw'
        className='object-contain'
      />
    </div>
  );
}
