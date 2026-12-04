import type { Metadata } from "next";
import Hero from "@/components/landing/Hero";
import Navbar from "@/components/landing/Navbar";
import Problema_Solucion from "@/components/landing/Problema_Solucion";
import Footer from "@/components/landing/Footer";
<<<<<<< HEAD
import Servicios from "@/components/landing/Servicios";
import SeccionParaQuien from "@/components/landing/seccion_Para_quien_Funcionalidades";
import Funcion from "@/components/landing/funcion";
import PorQueElegirnos from "@/components/landing/PorQueElegirnos";
import Suscripciones from "@/components/landing/Suscripciones";
import AparecerAlScroll from "@/components/landing/AparecerAlScroll";
=======

export const metadata: Metadata = {
  title: "Inicio",
  description:
    "Descubre Nearshop: encuentra comercios cercanos que tienen los productos que buscas.",
};
>>>>>>> fe7fbaf (feat: agregar SEO e identidad visual de Nearshop)

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Servicios />
        <Funcion />
        <Problema_Solucion />
        <SeccionParaQuien />
        <PorQueElegirnos />
        <Suscripciones />
      </main>
      <Footer />
      <AparecerAlScroll />
    </>
  );
}
