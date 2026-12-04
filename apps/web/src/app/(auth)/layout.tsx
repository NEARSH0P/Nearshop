import type { ReactNode } from "react";
import Link from "next/link";
import { IconoTienda } from "@/components/icons";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-6 px-4 py-12">
      <Link
        href="/"
        className="focus-visible:outline-primario flex items-center gap-2 self-start rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <IconoTienda className="text-primario size-6" />
        <span className="text-lg font-semibold">NearShop</span>
      </Link>
      {/* La caja envuelve todas las pantallas de sesión: login, registro, recuperar y admin */}
      <div className="bg-superficie border-borde rounded-lg border p-6 sm:p-8">{children}</div>
    </main>
  );
}
