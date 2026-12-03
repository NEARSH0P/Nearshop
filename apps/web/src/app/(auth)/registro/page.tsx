"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegistroClienteEmpresa() {
  const [tipo, setTipo] = useState("cliente");
  const router = useRouter();

  const [datos, setDatos] = useState({
    nombre: "",
    telefono: "",
    empresa: "",
    nit: "",
    direccion: "",
    correo: "",
    password: "",
  });

  const [errores, setErrores] = useState<Record<string, string>>({});

  const manejarCambio = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setDatos({ ...datos, [name]: value });
    // Limpia el error del campo apenas el usuario empieza a escribir
    if (errores[name]) {
      setErrores({ ...errores, [name]: "" });
    }
  };

  const cambiarTipo = (nuevoTipo: string) => {
    setTipo(nuevoTipo);
    setErrores({});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nuevosErrores: Record<string, string> = {};

    if (tipo === "cliente") {
      if (!datos.nombre.trim()) nuevosErrores.nombre = "Ingresa tu nombre completo";
      if (!datos.telefono.trim()) nuevosErrores.telefono = "Ingresa tu número de teléfono";
    } else {
      if (!datos.empresa.trim()) nuevosErrores.empresa = "Ingresa el nombre de la empresa";
      if (!datos.nit.trim()) nuevosErrores.nit = "Ingresa el NIT o documento";
      if (!datos.direccion.trim()) nuevosErrores.direccion = "Ingresa la dirección del local";
    }

    if (!datos.correo.trim() || !datos.correo.includes("@")) {
      nuevosErrores.correo = "Ingresa un correo electrónico válido";
    }

    if (datos.password.length < 6) {
      nuevosErrores.password = "La contraseña debe tener al menos 6 caracteres";
    }

    setErrores(nuevosErrores);

    // Si no hay ningún error, manda al login
    if (Object.keys(nuevosErrores).length === 0) {
      router.push("/login");
    }
  };

  return (
    <section className="flex min-h-screen items-center justify-center bg-fondo px-4 py-12 text-texto">
      <div className="w-full max-w-lg rounded-lg py-2.5 border border-borde bg-superficie p-6 sm:p-8">
        
        <h1 className="text-center text-2xl font-bold">Crea tu cuenta</h1>
        <p className="mt-2 text-center text-sm text-texto-suave">
          Selecciona el tipo de cuenta para registrarte en NearShop
        </p>

        {/* Botones Cliente / Empresa */}
        <div className="my-6 grid grid-cols-2 gap-2 rounded-lg py-1 bg-fondo p-1">
          <button
            type="button"
            onClick={() => cambiarTipo("cliente")}
            className={`rounded-lg py-2.5 text-sm font-semibold ${
              tipo === "cliente" ? "bg-primario text-fondo" : "text-texto-suave"
            }`}
          >
            Soy Cliente
          </button>

          <button
            type="button"
            onClick={() => cambiarTipo("empresa")}
            className={`rounded-lg py-2.5 text-sm font-semibold ${
              tipo === "empresa" ? "bg-primario text-fondo" : "text-texto-suave"
            }`}
          >
            Soy Empresa
          </button>
        </div>

        {/* noValidate desactiva la alerta blanca/amarilla del navegador */}
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {tipo === "cliente" ? (
            <>
              <div>
                <label className="mb-1 block text-sm font-medium">Nombre completo</label>
                <input
                  type="text"
                  name="nombre"
                  value={datos.nombre}
                  onChange={manejarCambio}
                  placeholder="Su nombre completo"
                  className={`w-full rounded-lg border bg-superficie-alta px-3.5 py-2.5 text-sm focus:outline-none ${
                    errores.nombre ? "border-error" : "border-borde focus:border-primario"
                  }`}
                />
                {errores.nombre && (
                  <p className="mt-1 text-xs text-error">{errores.nombre}</p>
                )}
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">Teléfono</label>
                <input
                  type="tel"
                  name="telefono"
                  value={datos.telefono}
                  onChange={manejarCambio}
                  placeholder="Su número de teléfono"
                  className={`w-full rounded-lg border bg-superficie-alta px-3.5 py-2.5 text-sm focus:outline-none ${
                    errores.telefono ? "border-error" : "border-borde focus:border-primario"
                  }`}
                />
                {errores.telefono && (
                  <p className="mt-1 text-xs text-error">{errores.telefono}</p>
                )}
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="mb-1 block text-sm font-medium">Nombre de la empresa</label>
                <input
                  type="text"
                  name="empresa"
                  value={datos.empresa}
                  onChange={manejarCambio}
                  placeholder="Ej. Tienda El Punto"
                  className={`w-full rounded-lg border bg-superficie-alta px-3.5 py-2.5 text-sm focus:outline-none ${
                    errores.empresa ? "border-error" : "border-borde focus:border-primario"
                  }`}
                />
                {errores.empresa && (
                  <p className="mt-1 text-xs text-error">{errores.empresa}</p>
                )}
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">NIT / Documento</label>
                <input
                  type="text"
                  name="nit"
                  value={datos.nit}
                  onChange={manejarCambio}
                  placeholder="Ej. 900123456-7"
                  className={`w-full rounded-lg border bg-superficie-alta px-3.5 py-2.5 text-sm focus:outline-none ${
                    errores.nit ? "border-error" : "border-borde focus:border-primario"
                  }`}
                />
                {errores.nit && (
                  <p className="mt-1 text-xs text-error">{errores.nit}</p>
                )}
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">Dirección del local</label>
                <input
                  type="text"
                  name="direccion"
                  value={datos.direccion}
                  onChange={manejarCambio}
                  placeholder="Ej. Calle 15 # 4-20"
                  className={`w-full rounded-lg border bg-superficie-alta px-3.5 py-2.5 text-sm focus:outline-none ${
                    errores.direccion ? "border-error" : "border-borde focus:border-primario"
                  }`}
                />
                {errores.direccion && (
                  <p className="mt-1 text-xs text-error">{errores.direccion}</p>
                )}
              </div>
            </>
          )}

          <div>
            <label className="mb-1 block text-sm font-medium">Correo electrónico</label>
            <input
              type="email"
              name="correo"
              value={datos.correo}
              onChange={manejarCambio}
              placeholder="correo@ejemplo.com"
              className={`w-full rounded-lg border bg-superficie-alta px-3.5 py-2.5 text-sm focus:outline-none ${
                errores.correo ? "border-error" : "border-borde focus:border-primario"
              }`}
            />
            {errores.correo && (
              <p className="mt-1 text-xs text-error">{errores.correo}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Contraseña</label>
            <input
              type="password"
              name="password"
              value={datos.password}
              onChange={manejarCambio}
              placeholder="••••••••"
              className={`w-full rounded-lg border bg-superficie-alta px-3.5 py-2.5 text-sm focus:outline-none ${
                errores.password ? "border-error" : "border-borde focus:border-primario"
              }`}
            />
            {errores.password && (
              <p className="mt-1 text-xs text-error">{errores.password}</p>
            )}
          </div>

          <button
            type="submit"
            className="mt-2 w-full cursor-pointer rounded-lg bg-primario py-3 text-sm font-semibold text-fondo"
          >
            {tipo === "cliente" ? "Registrarme como cliente" : "Registrar mi empresa"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-texto-suave">
          ¿Ya tienes una cuenta?{" "}
          <Link href="/login" className="font-semibold text-primario">
            Inicia sesión
          </Link>
        </p>

      </div>
    </section>
  );
}
