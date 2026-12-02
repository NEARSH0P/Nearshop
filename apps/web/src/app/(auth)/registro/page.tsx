import Link from "next/link";

export default function RegistroPage() {
    return (
         <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-4 px-4 py-12">
      <h1 className="text-2xl font-semibold">Crear cuenta</h1>
      <p className="text-texto-suave text-sm">Pronto podrás registrarte como Cliente o Empresa.</p>
      <Link href="/login" className="text-primario text-sm hover:underline">
        ¿Ya tienes cuenta? Inicia sesión
      </Link>
    </main>
  );
}