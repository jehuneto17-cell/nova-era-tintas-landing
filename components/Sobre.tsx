"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const SLIDES = [
  {
    src: "/images/sobre-3-prateleiras.png",
    w: 1672,
    h: 941,
    focus: "center",
    mobileSrc: "/images/sobre-3-prateleiras-mobile.png",
    mobileW: 1122,
    mobileH: 1402,
  },
  {
    src: "/images/sobre-1-mostruario.png",
    w: 1672,
    h: 941,
    focus: "center 70%",
    mobileSrc: "/images/sobre-1-mostruario-mobile.png",
    mobileW: 1122,
    mobileH: 1402,
  },
  {
    src: "/images/sobre-2-mostruario.png",
    w: 1672,
    h: 941,
    focus: "center",
    mobileSrc: "/images/sobre-2-mostruario-mobile.png",
    mobileW: 1122,
    mobileH: 1402,
  },
];

const SLIDE_DURATION_MS = 6000;

export function Sobre() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const slide = SLIDES[index];

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [reduceMotion]);

  return (
    <section className="relative isolate flex min-h-[420px] items-center overflow-hidden px-6 py-16 md:min-h-[560px] md:px-12 md:py-24">
      <AnimatePresence>
        <motion.div
          key={slide.src}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 1.2, ease: "easeInOut" }}
          className="absolute inset-0 -z-10"
        >
          <Image
            src={slide.src}
            alt="Interior da loja Nova Era Tintas"
            width={slide.w}
            height={slide.h}
            quality={95}
            sizes="100vw"
            className={`h-full w-full object-cover ${slide.mobileSrc ? "hidden md:block" : ""}`}
            style={{ objectPosition: slide.focus }}
          />
          {slide.mobileSrc && (
            <Image
              src={slide.mobileSrc}
              alt="Interior da loja Nova Era Tintas"
              width={slide.mobileW}
              height={slide.mobileH}
              quality={95}
              sizes="100vw"
              className="block h-full w-full object-cover md:hidden"
            />
          )}
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-900/90 via-navy-900/50 to-navy-900/20" />

      <div className="relative mx-auto max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
          Sobre nós
        </p>
        <h2 className="mt-3 text-2xl font-bold text-white md:text-4xl">
          Cor certa, produto certo, gente que entende do assunto.
        </h2>
        <p className="mt-4 text-sm text-white/85 md:mt-6 md:text-lg">
          A Nova Era Tintas nasceu para simplificar a escolha da tinta:
          variedade de verdade, marcas confiáveis como a Suvinil, e uma
          equipe que ajuda a acertar a cor e o produto antes de você levar
          pra casa.
        </p>
        <p className="mt-3 text-sm text-white/85 md:mt-4 md:text-lg">
          Do primeiro balde ao acabamento final, estamos aqui pra tirar
          dúvida, tingir na hora e garantir que o resultado saia como você
          imaginou.
        </p>

        <div className="mt-6 flex gap-2 md:mt-8">
          {SLIDES.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Ver imagem ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-8 bg-white" : "w-1.5 bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
