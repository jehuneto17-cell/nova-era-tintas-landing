"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const MARCAS = [
  {
    nome: "Suvinil",
    descricao: "A marca de maior destaque da nossa loja — linha completa, tecnologia de tingimento e garantia de qualidade em cada lata.",
    imagem: "/images/lata-suvinil.png",
  },
  {
    nome: "Coral",
    descricao: "Tradição e durabilidade para todo tipo de ambiente, de paredes internas a áreas externas expostas ao tempo.",
    imagem: "/images/lata-coral.png",
  },
];

export function Marcas() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="marcas" className="bg-white px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold text-navy-900 md:text-4xl">
          Marcas que trabalhamos
        </h2>
        <p className="mt-4 max-w-xl text-base text-navy-900/70 md:text-lg">
          Revenda autorizada das marcas mais confiáveis do mercado de tintas.
        </p>

        <div className="mt-14 grid grid-cols-1 divide-y divide-navy-900/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          {MARCAS.map(({ nome, descricao, imagem }, i) => (
            <motion.div
              key={nome}
              initial={reduceMotion ? undefined : { opacity: 0, y: 12 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, ease: "easeOut", delay: i * 0.08 }}
              className="flex items-center justify-between gap-6 py-8 text-left sm:px-12 sm:py-0 sm:first:pl-0 sm:last:pr-0"
            >
              <div>
                <p className="text-4xl font-black tracking-tight text-navy-900 md:text-5xl">
                  {nome}
                </p>
                <p className="mt-4 max-w-sm text-sm text-navy-900/70">{descricao}</p>
              </div>
              <Image
                src={imagem}
                alt={`Lata de tinta ${nome}`}
                width={200}
                height={280}
                className="h-32 w-auto shrink-0 md:h-40"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
