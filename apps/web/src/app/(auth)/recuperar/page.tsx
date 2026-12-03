"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { IconoTienda } from "@/components/icons";

export default function RecuperarPage() {
  const [correo, setCorreo] = useState("");

  const [error, setError] = useState("");

  const [cargando, setCargando] = useState(false);

  const [enviado, setEnviado] = useState(false);

  const mensajeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (enviado) mensajeRef.current?.focus();
  }, [enviado]);

  function validarCorreo(valor: string) {
    if (valor.trim() === "") return "Escribe tu correo electrónico.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor.trim()))
      return "Escribe un correo válido, como tucorreo@ejemplo.com.";
    return "";
  }

  function manejarEnvio(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const mensaje = validarCorreo(correo);
    setError(mensaje);
    if (mensaje) return;
    setCargando(true);
    setTimeout(() => {
      setCargando(false);
      setEnviado(true);
    }, 1000);
  }

  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-6 px-4 py-12">
      <Link
        href="/"
        className="focus-visible:outline-primario flex items-center gap-2 self-start rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <IconoTienda className="text-primario size-6" />
        <span className="text-lg font-semibold">NearShop</span>
      </Link>
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold">Recuperar contraseña</h1>
        <p className="text-texto-suave text-sm">
          Escribe tu correo y te enviaremos un enlace para crear una contraseña nueva.
        </p>
      </div>

      {enviado ? (
        <div ref={mensajeRef} tabIndex={-1} className="flex flex-col gap-4 outline-none">
          <Alert tipo="exito">
            Si existe una cuenta con <strong>{correo.trim()}</strong>, te enviamos un enlace para
            crear una contraseña nueva. Revisa tu bandeja de entrada y la carpeta de spam.
          </Alert>
          <Button
            variant="secundario"
            onClick={() => {
              setEnviado(false);
              setCorreo("");
            }}
          >
            Usar otro correo
          </Button>
        </div>
      ) : (
        <form noValidate onSubmit={manejarEnvio} className="flex flex-col gap-4">
          <Input
            label="Correo electrónico"
            type="email"
            name="correo"
            autoComplete="email"
            placeholder="tucorreo@ejemplo.com"
            value={correo}
            error={error}
            onChange={(e) => {
              setCorreo(e.target.value);
              if (error) setError("");
            }}
          />
          <Button type="submit" cargando={cargando}>
            Enviar enlace
          </Button>
        </form>
      )}

      <Link href="/login" className="text-primario self-start py-3 text-sm hover:underline">
        Volver a iniciar sesión
      </Link>
    </main>
  );
}
