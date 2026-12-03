"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { StoreCta } from "./StoreCta";

const CATEGORIAS = [
  { nome: "Tintas", imagem: "/images/categorias/tintas.png", w: 1695, h: 928 },
  { nome: "Impermeabilizantes", imagem: "/images/categorias/impermeabilizantes.png", w: 1695, h: 928 },
  { nome: "Texturas e Pedras Naturais", imagem: "/images/categorias/texturas.png", w: 1694, h: 928 },
  { nome: "Vernizes", imagem: "/images/categorias/vernizes.jpg", w: 672, h: 368 },
  { nome: "Ferramentas", imagem: "/images/categorias/ferramentas.png", w: 1694, h: 928 },
  { nome: "Solventes", imagem: "/images/categorias/solventes.png", w: 1695, h: 928 },
];

export function Vitrine() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="produtos" className="bg-white px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-6xl text-center">
        <h2 className="text-3xl font-bold text-navy-900 md:text-4xl">
          Nossas categorias
        </h2>
        <p className="mt-4 text-base text-navy-900/70 md:text-lg">
          Tudo o que você precisa para o seu projeto, em um só lugar.
        </p>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIAS.map(({ nome, imagem, w, h }, i) => (
            <motion.div
              key={nome}
              initial={reduceMotion ? undefined : { opacity: 0, y: 12 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, ease: "easeOut", delay: i * 0.06 }}
              className="group relative overflow-hidden rounded-2xl"
            >
              <Image
                src={imagem}
                alt={nome}
                width={w}
                height={h}
                quality={90}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-navy-900/10 to-transparent" />
              <span className="absolute bottom-5 left-6 text-lg font-bold text-white">
                {nome}
              </span>
              <StoreCta visuallyHidden aria-label={nome} className="absolute inset-0" />
            </motion.div>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <StoreCta className="items-center gap-2 rounded-full bg-blue-600 px-8 py-4 text-sm font-semibold text-white transition-transform hover:scale-[1.03]" />
        </div>
      </div>
    </section>
  );
}
