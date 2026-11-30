"use client";

import { useState, type ComponentProps } from "react";
import { Input } from "./input";

type PasswordInputProps = Omit<ComponentProps<typeof Input>, "type" | "accion">;

export function PasswordInput(props: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <Input
      {...props}
      type={visible ? "text" : "password"}
      accion={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label="Mostrar contraseña"
          aria-pressed={visible}
          className="rounded-sm p-1 text-texto-suave hover:text-texto focus-visible:outline-2 focus-visible:outline-primario"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
            {visible && <line x1="2" y1="2" x2="22" y2="22" />}
          </svg>
        </button>
      }
    />
  );
}
