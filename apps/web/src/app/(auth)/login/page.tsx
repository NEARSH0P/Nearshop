import { iniciarSesion } from "@/lib/sesion";
import { Button } from "@/components/ui/Button";
import { usuarios } from "@/lib/mock/usuarios";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold">Iniciar sesión</h1>
        <p className="text-texto-suave text-sm">Prototipo: elige un usuario de prueba.</p>
      </div>

      <div className="flex flex-col gap-3">
        {usuarios.map((usuario) => (
          <form key={usuario.id} action={iniciarSesion.bind(null, usuario.rol)}>
            <Button type="submit" variant="secundario">
              Entrar como {usuario.nombre} ({usuario.rol})
            </Button>
          </form>
        ))}
      </div>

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
