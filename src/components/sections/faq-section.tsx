import { Reveal } from '@/components/shared/reveal';
import { Section } from '@/components/shared/section';
import { SectionHeading } from '@/components/shared/section-heading';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { faqSection, faqs } from '@/config/content';

export function FaqSection() {
  return (
    <Section tone='soft' id='faq'>
      <Reveal>
        <SectionHeading {...faqSection} />
      </Reveal>
      <Reveal className='mx-auto mt-10 max-w-5xl'>
        <Accordion type='single' collapsible defaultValue='faq-0'>
          {faqs.map((faq, i) => (
            <AccordionItem key={faq.question} value={`faq-${i}`}>
              <AccordionTrigger>
                <span className='w-6 shrink-0 text-sm font-bold md:w-8'>
                  {String(i + 1).padStart(2, '0')}
                </span>
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className='pl-10 pr-12 md:pl-16'>
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </Section>
  );
}
