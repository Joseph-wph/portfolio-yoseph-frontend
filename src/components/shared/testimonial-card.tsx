import Image from "next/image";
import { Star } from "lucide-react";
import type { Testimonial } from "@/types";

export function TestimonialCard({ quote, name, role, avatar, rating }: Testimonial) {
  return (
    <figure className="flex h-full flex-col items-center rounded-3xl border-2 border-primary-2 bg-primary-3 p-6 text-center shadow-md shadow-primary-2/40 md:p-8">
      <div className="flex gap-1" role="img" aria-label={`${rating} out of 5 stars`}>
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="size-4 fill-amber-400 text-amber-400" aria-hidden />
        ))}
      </div>
      <blockquote className="mt-5 flex-1 text-xs leading-relaxed text-neutral-700 md:text-sm">“{quote}”</blockquote>
      <Image src={avatar} alt={name} width={80} height={80} className="mt-6 size-14 rounded-full object-cover" />
      <figcaption className="mt-2">
        <p className="text-xs font-bold text-neutral-900">{name}</p>
        <p className="text-xs text-neutral-700">{role}</p>
      </figcaption>
    </figure>
  );
}
