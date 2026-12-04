import type { Metadata } from "next";
import { iniciarSesion } from "@/lib/sesion";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { Input } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Iniciar sesión",
  description:
    "Inicia sesión en Nearshop para descubrir comercios y productos cercanos.",
};

export const instant = false;

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold">Qué bueno verte de nuevo</h1>
        <p className="text-texto-suave text-sm">
          Inicia sesión y sigue descubriendo lo que está cerca de ti
        </p>
      </div>

      {error === "correo" && (
        <Alert tipo="error">No encontramos una cuenta asociada a ese correo.</Alert>
      )}
      {error === "rol" && (
        <Alert tipo="error">
          Esta cuenta es de administrador. Usa el acceso de administración.
        </Alert>
      )}

      <form action={iniciarSesion} className="flex flex-col gap-4">
        <Input
          label="Correo electrónico"
          type="email"
          name="correo"
          autoComplete="email"
          placeholder="tu@correo.com"
          required
        />
        <PasswordInput label="Contraseña" name="contrasena" autoComplete="current-password" />
        <Button type="submit" className="mt-2">
          Iniciar sesión
        </Button>
      </form>

      <div className="flex flex-col gap-2 text-sm">
        <Link
          href="/registro"
          className="text-primario focus-visible:outline-primario self-start rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          ¿No tienes cuenta? Regístrate
        </Link>
        <Link
          href="/recuperar"
          className="text-primario focus-visible:outline-primario self-start rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          ¿Olvidaste tu contraseña?
        </Link>
        <Link
          href="/"
          className="text-texto-suave focus-visible:outline-primario self-start rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}