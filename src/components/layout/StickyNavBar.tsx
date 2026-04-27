'use client';

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaInstagram, FaWhatsapp, FaBars, FaTimes } from "react-icons/fa";
import { navigation } from "@/data/content";
import ButtonLink from "@/components/ui/ButtonLink";

export default function StickyNavBar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed left-0 top-0 z-50 w-full border-b border-brand-lightTeal/50 bg-brand-beige/95 backdrop-blur transition-all duration-500">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <div className="flex items-center gap-10">
          <Link href="/" aria-label="Minakshi Gupta — Home" className="flex items-center gap-3 transition-opacity hover:opacity-80">
            <Image
              src="/icons/mglogocropped.png"
              alt="MG monogram"
              width={44}
              height={32}
              className="h-8 w-auto"
              priority
            />
            <span className="hidden font-heading text-sm uppercase tracking-[0.2em] text-brand-charcoal lg:inline">
              Minakshi Gupta
            </span>
          </Link>
          <div className="hidden items-center gap-8 text-sm font-medium md:flex">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-brand-darkTeal transition-colors hover:text-brand-forest"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-4 text-lg text-brand-charcoal lg:flex">
            <a href="https://www.instagram.com/minakshiguptaconsultancy" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FaInstagram className="transition hover:text-brand-forest" />
            </a>
            <a href="https://wa.me/919396548547" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <FaWhatsapp className="transition hover:text-brand-forest" />
            </a>
          </div>
          <ButtonLink href="/contact" className="hidden px-5 py-2.5 md:inline-flex">
            Schedule a Call
          </ButtonLink>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-full border border-brand-lightTeal p-2 text-xl text-brand-charcoal md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="flex flex-col gap-4 border-t border-brand-lightTeal/50 bg-brand-beige px-6 py-5 text-sm font-medium md:hidden">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-brand-darkTeal transition hover:text-brand-forest"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <ButtonLink href="/contact" onClick={() => setIsOpen(false)}>
            Schedule a Call
          </ButtonLink>
          <div className="flex gap-5 pt-1 text-xl text-brand-charcoal">
            <a href="https://www.instagram.com/minakshiguptaconsultancy" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="https://wa.me/919396548547" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <FaWhatsapp />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
