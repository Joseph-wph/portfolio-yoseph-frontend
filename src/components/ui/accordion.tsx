'use client';

import * as React from 'react';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { Minus, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

export const Accordion = AccordionPrimitive.Root;

export function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      className={cn('border-b border-primary-2 last:border-b-0', className)}
      {...props}
    />
  );
}

/**
 * Sesuai desain: item terbuka = lingkaran solid + ikon Plus, item tertutup = lingkaran outline + ikon Minus.
 * Ingin dibalik? Tukar kelas "hidden"/"block" pada dua ikon di bawah.
 */
export function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className='flex'>
      <AccordionPrimitive.Trigger
        className={cn(
          'group flex flex-1 cursor-pointer items-center gap-4 py-5 text-left text-sm font-semibold text-neutral-900 focus-visible:outline-2 focus-visible:outline-primary-1 md:gap-8 md:text-base',
          className
        )}
        {...props}
      >
        {children}
        <span className='ml-auto grid size-9 shrink-0 place-items-center rounded-full border border-primary-1 text-primary-1 transition-colors group-data-[state=open]:bg-primary-1 group-data-[state=open]:text-white'>
          <Plus
            className='hidden size-4 group-data-[state=open]:block'
            aria-hidden
          />
          <Minus
            className='block size-4 group-data-[state=open]:hidden'
            aria-hidden
          />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

export function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      className='overflow-hidden text-sm text-neutral-700 data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down'
      {...props}
    >
      <div className={cn('pb-5', className)}>{children}</div>
    </AccordionPrimitive.Content>
  );
}
