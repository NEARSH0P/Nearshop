"use client";

import { useEffect } from "react";

// No dibuja nada: vigila los elementos con data-aparecer y les pone la clase "visible"
// cuando entran en pantalla. La animación está en globals.css
export default function AparecerAlScroll() {
  useEffect(() => {
    // En el orden de la página, de arriba a abajo
    const elementos = Array.from(document.querySelectorAll("[data-aparecer]"));

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (!entrada.isIntersecting) continue;
          // Muestra este y todos los de arriba: con un scroll rápido algunos pasan de largo sin "entrar"
          const posicion = elementos.indexOf(entrada.target);
          for (const elemento of elementos.slice(0, posicion + 1)) {
            elemento.classList.add("visible");
            observador.unobserve(elemento); // una sola vez: al subir no se vuelve a esconder
          }
        }
      },
      // -10% abajo: aparece cuando ya entró un poco, no justo al asomar por el borde
      { rootMargin: "0px 0px -10% 0px" },
    );

    elementos.forEach((elemento) => observador.observe(elemento));
    // Recién ahora se esconden los elementos: sin JS todo queda visible
    document.documentElement.classList.add("con-aparecer");

    return () => observador.disconnect();
  }, []);

  return null;
}
