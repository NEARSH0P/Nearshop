
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Crear cuenta",
  description:
    "Conoce el registro de Nearshop y prepárate para descubrir comercios cercanos como Cliente o Empresa.",
};

export default function RegistroPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-semibold">Crear cuenta</h1>
      <p className="text-texto-suave text-sm">
        Pronto podrás registrarte como Cliente o Empresa.
      </p>
      <Link
        href="/login"
        className="text-primario focus-visible:outline-primario self-start rounded-sm text-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        ¿Ya tienes cuenta? Inicia sesión
      </Link>
    </div>
  );
}
