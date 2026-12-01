import type { ReactNode } from "react";

type AlertProps = {
  tipo: "exito" | "error";
  children: ReactNode;
};

const estilos = {
  exito: "border-primario text-primario-claro",
  error: "border-error text-error",
};

export function Alert({ tipo, children }: AlertProps) {
  return (
    <div
      role={tipo === "error" ? "alert" : "status"}
      className={`bg-superficie w-full rounded-md border px-4 py-3 text-sm ${estilos[tipo]}`}
    >
      {children}
    </div>
  );
}
