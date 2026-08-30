"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "./icons/WhatsAppIcon";
import { InstagramIcon } from "./icons/InstagramIcon";

const ADDRESS_LINE1 = "R. Dom Inácio J. Dalmonte";
const ADDRESS_LINE2 = "Jardim Paineiras, Itaú de Minas - MG, 37975-000";
const MAPS_QUERY = encodeURIComponent(
  `${ADDRESS_LINE1}, ${ADDRESS_LINE2}`
);

export function Contato() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="contato" className="bg-offwhite px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:gap-16">
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: 12 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
            Contato
          </p>
          <h2 className="mt-3 text-3xl font-bold text-navy-900 md:text-4xl">
            Fale com a gente
          </h2>
          <p className="mt-4 max-w-md text-base text-navy-900/70 md:text-lg">
            Tire dúvida sobre cor, produto ou entrega. Atendimento direto pelo
            WhatsApp ou visite a loja em Itaú de Minas.
          </p>

          <div className="mt-8 flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <MapPin size={20} className="mt-0.5 shrink-0 text-blue-600" />
              <span className="text-sm text-navy-900 md:text-base">
                {ADDRESS_LINE1}
                <br />
                {ADDRESS_LINE2}
              </span>
            </div>
            <a
              href="tel:+5531972671950"
              className="flex items-center gap-3 text-sm text-navy-900 hover:text-blue-600 md:text-base"
            >
              <Phone size={20} className="shrink-0 text-blue-600" />
              (31) 97267-1950
            </a>
            <a
              href="https://wa.me/5531972671950"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-navy-900 hover:text-blue-600 md:text-base"
            >
              <WhatsAppIcon size={20} />
              WhatsApp
            </a>
            <a
              href="https://instagram.com/novaeratintas"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-navy-900 hover:text-blue-600 md:text-base"
            >
              <InstagramIcon size={20} />
              Instagram
            </a>
          </div>

          <a
            href="https://wa.me/5531972671950"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-900"
          >
            Chamar no WhatsApp
          </a>
        </motion.div>

        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: 12 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
          className="min-h-[280px] overflow-hidden rounded-2xl md:min-h-full"
        >
          <iframe
            title="Localização da Nova Era Tintas no mapa"
            src={`https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`}
            className="h-full min-h-[280px] w-full border-0 md:min-h-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </section>
  );
}
