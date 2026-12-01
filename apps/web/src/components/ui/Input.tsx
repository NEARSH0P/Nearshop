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
      <label htmlFor={inputId} className="text-sm font-semibold text-texto">
        {label}
      </label>

      <div className="relative">
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={`w-full rounded-md border bg-superficie px-3 py-2 text-base text-texto placeholder:text-texto-suave focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primario ${error ? "border-error" : "border-borde"} ${accion ? "pr-11" : ""} ${className}`}
          {...props}
        />
        {accion && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-2">{accion}</div>
        )}
      </div>

      {error && (
        <p id={errorId} className="text-sm text-error">
          {error}
        </p>
      )}
    </div>
  );
}