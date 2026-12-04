import { iniciarSesionAdmin } from "@/lib/sesion";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { Input } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";
import Link from "next/link";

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
        <h1 className="text-2xl font-semibold">Acceso de administración</h1>
        <p className="text-texto-suave text-sm">Inicia sesión con tu cuenta de administrador</p>
      </div>

      {error === "correo" && (
        <Alert tipo="error">No encontramos una cuenta asociada a ese correo.</Alert>
      )}
      {error === "rol" && (
        <Alert tipo="error">Esta cuenta no tiene permisos de administrador.</Alert>
      )}

      <form action={iniciarSesionAdmin} className="flex flex-col gap-4">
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

      <Link
        href="/"
        className="text-texto-suave focus-visible:outline-primario self-start rounded-sm text-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        Volver al inicio
      </Link>
    </div>
  );
}
