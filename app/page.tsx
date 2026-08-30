import { Hero } from "@/components/Hero";
import { Diferenciais } from "@/components/Diferenciais";
import { Marcas } from "@/components/Marcas";
import { Vitrine } from "@/components/Vitrine";
import { ProvaSocial } from "@/components/ProvaSocial";
import { Sobre } from "@/components/Sobre";
import { Contato } from "@/components/Contato";

export default function Home() {
  return (
    <main>
      <Hero />
      <Diferenciais />
      <Marcas />
      <Vitrine />
      <ProvaSocial />
      <Sobre />
      <Contato />
    </main>
  );
}
