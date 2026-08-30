"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Star } from "lucide-react";

const DEPOIMENTOS = [
  {
    nome: "Carlos Mendes",
    local: "Itaú de Minas, MG",
    nota: 5,
    data: "há 2 semanas",
    texto:
      "Comprei a tinta pra reformar a fachada de casa e o atendimento foi excelente. Cor ficou exatamente como eu queria.",
  },
  {
    nome: "Fernanda Rocha",
    local: "Alfenas, MG",
    nota: 5,
    data: "há 1 mês",
    texto:
      "Uso a máquina de tingimento deles sempre que preciso de uma cor específica. Nunca errou.",
  },
  {
    nome: "João Pereira",
    local: "Itaú de Minas, MG",
    nota: 5,
    data: "há 1 mês",
    texto:
      "Preço justo e entrega rápida para a região. Já é a segunda vez que compro lá.",
  },
  {
    nome: "Renata Souza",
    local: "Nepomuceno, MG",
    nota: 4,
    data: "há 2 meses",
    texto:
      "Bom atendimento e produto de qualidade. Só achei o estoque de algumas cores meio limitado no dia que fui.",
  },
  {
    nome: "Marcos Vinícius",
    local: "Itaú de Minas, MG",
    nota: 5,
    data: "há 3 meses",
    texto:
      "Time explicou direitinho qual tinta usar em cada ambiente. Facilitou muito a escolha na reforma do escritório.",
  },
  {
    nome: "Patrícia Lima",
    local: "Alfenas, MG",
    nota: 5,
    data: "há 3 meses",
    texto:
      "Entrega rápida e a lata veio bem lacrada, sem vazamento. Voltarei a comprar com certeza.",
  },
];

function initials(nome: string) {
  return nome
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();
}

export function ProvaSocial() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-offwhite px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-6xl text-center">
        <h2 className="text-3xl font-bold text-navy-900 md:text-4xl">
          Quem confia na Nova Era Tintas
        </h2>

        <div className="mt-4 flex items-center justify-center gap-2 text-amber-400">
          {Array.from({ length: 5 }).map((_, idx) => (
            <Star key={idx} size={18} fill="currentColor" strokeWidth={0} />
          ))}
          <span className="ml-1 text-sm font-semibold text-navy-900/70">
            4.8 de 5 · 6 avaliações
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DEPOIMENTOS.map(({ nome, local, nota, data, texto }, i) => (
            <motion.div
              key={nome}
              initial={reduceMotion ? undefined : { opacity: 0, y: 12 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, ease: "easeOut", delay: (i % 3) * 0.08 }}
              className="rounded-2xl bg-white p-8 text-left shadow-sm"
            >
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    size={14}
                    fill={idx < nota ? "currentColor" : "none"}
                    strokeWidth={idx < nota ? 0 : 1.5}
                    className={idx < nota ? "text-amber-400" : "text-navy-900/25"}
                  />
                ))}
              </div>

              <p className="mt-4 text-sm text-navy-900/80">&ldquo;{texto}&rdquo;</p>

              <div className="mt-6 flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-900/5 text-xs font-bold text-navy-900">
                  {initials(nome)}
                </span>
                <div>
                  <p className="text-sm font-bold text-navy-900">{nome}</p>
                  <p className="text-xs text-navy-900/50">
                    {local} · {data}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
