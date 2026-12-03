import Hero from "@/components/landing/Hero";
import Navbar from "@/components/landing/Navbar";
import SeccionSolucionProblemaFuncion from "@/components/landing/seccion_Solucion_Problema_funcion";
import SeccionParaQuienFuncionalidades from "@/components/landing/seccion_Para_quien_Funcionalidades";
import Footer from "@/components/landing/Footer";
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SeccionParaQuienFuncionalidades />
        <SeccionSolucionProblemaFuncion />
      </main>
      <Footer />
    </>
  );
}
