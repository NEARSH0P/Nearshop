import { iniciarSesionAdmin } from "@/lib/sesion";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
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
        <p className="text-texto-suave text-sm">Inicia sesión con tu cuenta de administrador.</p>
      </div>

      {error === "correo" && (
        <Alert tipo="error">No encontramos una cuenta asociada a ese correo.</Alert>
      )}
      {error === "rol" && (
        <Alert tipo="error">Esta cuenta no tiene permisos de administrador.</Alert>
      )}

      <form action={iniciarSesionAdmin} className="flex flex-col gap-6">
        <input
          type="email"
          name="correo"
          placeholder="Correo electrónico"
          required
          className="border-borde bg-superficie text-texto placeholder:text-texto-suave focus:ring-primario rounded-md border px-3 py-2 focus:ring-2 focus:ring-offset-1 focus:outline-none"
        />
        <input
          type="password"
          name="contrasena"
          placeholder="Contraseña"
          className="border-borde bg-superficie text-texto placeholder:text-texto-suave focus:ring-primario rounded-md border px-3 py-2 focus:ring-2 focus:ring-offset-1 focus:outline-none"
        />
        <Button type="submit">Iniciar sesión</Button>
      </form>
    </div>
  );
}
