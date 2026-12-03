import Hero from "@/components/landing/Hero";
import Navbar from "@/components/landing/Navbar";
import SeccionSolucionProblemaFuncion from "@/components/landing/seccion_Solucion_Problema_funcion";
import Footer from "@/components/landing/Footer";
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SeccionSolucionProblemaFuncion />
      </main>
      <Footer />
    </>
  );
}
