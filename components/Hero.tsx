"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { StoreCta } from "./StoreCta";
import { InstagramIcon } from "./icons/InstagramIcon";
import { WhatsAppIcon } from "./icons/WhatsAppIcon";

const NAV_ITEMS = [
  { label: "Produtos", href: "#produtos" },
  { label: "Cores", href: "#" },
  { label: "Marcas", href: "#marcas" },
  { label: "Promoções", href: "#" },
  { label: "Contato", href: "#contato" },
];

export function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src="/images/hero-nova-era-tintas.png"
        alt="Casa moderna ao entardecer com a marca Nova Era Tintas"
        width={1672}
        height={941}
        priority
        quality={95}
        sizes="100vw"
        className="hidden md:block w-full h-auto"
      />
      <Image
        src="/images/hero-nova-era-tintas-mobile.png"
        alt="Casa moderna ao entardecer com a marca Nova Era Tintas"
        width={1122}
        height={1402}
        priority
        quality={95}
        sizes="100vw"
        className="block md:hidden w-full h-auto"
      />

      <div className="absolute inset-x-0 top-0 flex items-center justify-between px-6 py-6 md:px-12">
        <StoreCta
          label="Loja"
          className="rounded-full bg-navy-900 px-5 py-2 text-sm font-semibold text-white"
        />

        <nav className="hidden lg:absolute lg:left-1/2 lg:flex lg:-translate-x-1/2 items-center gap-8 text-sm font-medium text-navy-900">
          {NAV_ITEMS.map(({ label, href }) => (
            <a key={label} href={href} className="hover:text-blue-600 transition-colors">
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="tel:+5535984141300"
            className="hidden lg:flex items-center gap-2 text-sm font-medium text-navy-900"
          >
            <Phone size={16} />
            (35) 98414-1300
          </a>
          <a
            href="https://instagram.com/novaeratintas"
            aria-label="Instagram"
            className="hidden lg:flex h-9 w-9 items-center justify-center rounded-full bg-navy-900 text-white"
          >
            <InstagramIcon size={16} />
          </a>
          <a
            href="https://wa.me/5535984141300"
            aria-label="WhatsApp"
            className="hidden lg:flex h-9 w-9 items-center justify-center rounded-full bg-navy-900 text-white"
          >
            <WhatsAppIcon size={16} />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-900 text-white lg:hidden"
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-[5] bg-navy-900/20 lg:hidden"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute inset-x-6 top-20 z-10 flex flex-col gap-1 rounded-2xl bg-white p-4 shadow-lg lg:hidden"
          >
            {NAV_ITEMS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-navy-900 hover:bg-offwhite hover:text-blue-600"
              >
                {label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-3 border-t border-offwhite px-3 pt-3">
              <a
                href="tel:+5535984141300"
                aria-label="Telefone"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-900 text-white"
              >
                <Phone size={16} />
              </a>
              <a
                href="https://instagram.com/novaeratintas"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-900 text-white"
              >
                <InstagramIcon size={16} />
              </a>
              <a
                href="https://wa.me/5535984141300"
                aria-label="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-900 text-white"
              >
                <WhatsAppIcon size={16} />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Link invisível sobre o botão "Ver produtos" já desenhado na imagem */}
      <div className="absolute left-[6%] top-[54%] h-[6%] w-[14%] md:left-[16.5%] md:top-[54%] md:h-[6%] md:w-[9%]">
        <StoreCta
          visuallyHidden
          aria-label="Ver produtos"
          className="h-full w-full"
        />
      </div>
    </section>
  );
}
