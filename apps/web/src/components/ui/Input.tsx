import { useId, type ComponentProps, type ReactNode } from "react";

type InputProps = ComponentProps<"input"> & {
  label: string;
  error?: string;
  accion?: ReactNode; // algo dentro del campo, a la derecha (el ojo de PasswordInput)
};

export function Input({ label, error, accion, id, className = "", ...props }: InputProps) {
  const idGenerado = useId();
  const inputId = id ?? idGenerado;
  const errorId = `${inputId}-error`;

  return (
    <div className="flex w-full flex-col gap-1">
      <label htmlFor={inputId} className="text-texto text-sm font-semibold">
        {label}
      </label>

      <div className="relative">
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={`bg-superficie-alta text-texto placeholder:text-texto-suave focus-visible:outline-primario w-full rounded-md border px-3 py-2 text-base focus-visible:outline-2 focus-visible:outline-offset-2 ${error ? "border-error" : "border-borde"} ${accion ? "pr-11" : ""} ${className}`}
          {...props}
        />
        {accion && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-2">{accion}</div>
        )}
      </div>

      {error && (
        <p id={errorId} className="text-error text-sm">
          {error}
        </p>
      )}
    </div>
  );
}
