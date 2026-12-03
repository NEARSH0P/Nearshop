
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { IconoTienda } from "@/components/icons";

export const metadata: Metadata = {
  title: "Recuperar contraseña",
  description:
    "Recupera el acceso a tu cuenta de Nearshop y continúa descubriendo comercios cercanos.",
};

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-6 px-4 py-12">
      <Link
        href="/"
        className="focus-visible:outline-primario flex items-center gap-2 self-start rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <IconoTienda className="text-primario size-6" />
        <span className="text-lg font-semibold">NearShop</span>
      </Link>
      {children}
    </main>
  );
}
