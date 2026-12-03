import Hero from "@/components/landing/Hero";
import Navbar from "@/components/landing/Navbar";
import SeccionSolucionProblemaFuncion from "@/components/landing/seccion_Solucion_Problema_funcion";
import Footer from "@/components/landing/Footer";
import Servicios from "@/components/landing/Servicios";
import SeccionParaQuien from "@/components/landing/seccion_Para_quien_Funcionalidades";
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Servicios />
        <SeccionParaQuien />
        <SeccionSolucionProblemaFuncion />
      </main>
      <Footer />
    </>
  );
}
