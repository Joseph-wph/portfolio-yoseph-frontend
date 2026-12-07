import Image from "next/image";
import type { SocialLink } from "@/types";

export function SocialLinks({ items }: { items: SocialLink[] }) {
  return (
    <ul className="flex items-center gap-4">
      {items.map((item) => (
        <li key={item.label}>
          <a href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.label} className="block">
            <Image src={item.icon} alt="" width={24} height={24} className="size-6" />
          </a>
        </li>
      ))}
    </ul>
  );
}
