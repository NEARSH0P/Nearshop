import Link from "next/link";

export default function RecuperarPage() {
  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-4 px-4 py-12">
      <h1 className="text-2xl font-semibold">Recuperar contraseña</h1>
      <p className="text-texto-suave text-sm">Pronto podrás recuperar tu contraseña desde aquí.</p>
      <Link href="/login" className="text-primario text-sm hover:underline">
        Volver a iniciar sesión
      </Link>
    </main>
  );
}