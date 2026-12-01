import type { ComponentProps } from "react";

type ButtonProps = ComponentProps<"button"> & {
  variant?: "principal" | "secundario";
  cargando?: boolean;
};

const variantes = {
  principal: "bg-primario text-fondo hover:bg-primario-claro",
  secundario: "border border-borde bg-transparent text-texto hover:bg-superficie-alta",
};

export function Button({
  variant = "principal",
  cargando = false,
  disabled,
  type = "button",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || cargando}
      aria-busy={cargando || undefined}
      className={`focus-visible:outline-primario inline-flex w-full items-center justify-center gap-2 rounded-md px-4 py-3 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${variantes[variant]} ${className}`}
      {...props}
    >
      {cargando && (
        <span
          aria-hidden="true"
          className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
      {cargando ? "Cargando…" : children}
    </button>
  );
}
