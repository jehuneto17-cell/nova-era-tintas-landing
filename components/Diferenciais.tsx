"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BadgeCheck, Gem, Palette, Truck } from "lucide-react";

const CARDS = [
  {
    icon: BadgeCheck,
    eyebrow: "Revenda autorizada",
    title: "Revenda autorizada Suvinil",
    description:
      "Trabalhamos com uma das marcas mais confiáveis do mercado de tintas.",
    accent: true,
  },
  {
    icon: Gem,
    title: "Qualidade garantida",
    description:
      "Produtos de linha premium, armazenados e preparados do jeito certo.",
  },
  {
    icon: Palette,
    title: "Tecnologia e cores que inspiram",
    description:
      "Máquina de tingimento para acertar a cor exata que você escolheu.",
  },
  {
    icon: Truck,
    title: "Atendimento e entrega para toda a região",
    description:
      "Itaú de Minas e cidades vizinhas, com orientação de quem entende de tinta.",
  },
];

export function Diferenciais() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-offwhite px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold text-navy-900 md:text-4xl">
          Por que escolher a Nova Era Tintas
        </h2>
        <p className="mt-4 max-w-xl text-base text-navy-900/70 md:text-lg">
          Qualidade, tecnologia e atendimento em cada lata.
        </p>

        <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-12 sm:grid-cols-2">
          {CARDS.map(({ icon: Icon, eyebrow, title, description, accent }, i) => (
            <motion.div
              key={title}
              initial={reduceMotion ? undefined : { opacity: 0, y: 12 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, ease: "easeOut", delay: i * 0.08 }}
              className="text-left"
            >
              <Icon
                size={28}
                strokeWidth={1.75}
                className={accent ? "text-red-700" : "text-blue-600"}
              />

              {eyebrow && (
                <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-red-700">
                  {eyebrow}
                </p>
              )}
              <h3 className={`text-lg font-bold text-navy-900 ${eyebrow ? "mt-2" : "mt-5"}`}>
                {title}
              </h3>
              <p className="mt-2 text-sm text-navy-900/70">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
