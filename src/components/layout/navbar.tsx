"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/shared/container";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { navCta, navItems } from "@/config/content";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <Container className="flex h-20 items-center justify-between">
        <Logo />

        {/* Tablet & desktop */}
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-neutral-900 hover:text-primary-1">
              {item.label}
            </Link>
          ))}
          <Button asChild>
            <Link href={navCta.href}>{navCta.label}</Link>
          </Button>
        </nav>

        {/* Mobile */}
        <button
          type="button"
          className="grid size-10 cursor-pointer place-items-center rounded-md text-primary-1 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            className="mx-5 rounded-2xl border border-primary-2 bg-white p-4 shadow-lg md:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <ul className="flex flex-col gap-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={close} className="block rounded-lg px-3 py-3 text-sm font-medium hover:bg-primary-3">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Button asChild className="w-full">
                  <Link href={navCta.href} onClick={close}>{navCta.label}</Link>
                </Button>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
