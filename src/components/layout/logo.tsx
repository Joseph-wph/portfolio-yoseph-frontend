import Image from "next/image";
import Link from "next/link";
import { ASSETS } from "@/config/assets";
import { siteConfig } from "@/config/content";

export function Logo() {
  return (
    <Link href="#home" aria-label={`${siteConfig.name} - Home`}>
      <Image src={ASSETS.logo} alt="" width={48} height={40} className="h-9 w-auto md:h-10" priority />
    </Link>
  );
}
