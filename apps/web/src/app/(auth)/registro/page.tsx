"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Input } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { Button } from "@/components/ui/Button";

type Tipo = "cliente" | "empresa";

const tipos: { valor: Tipo; texto: string }[] = [
  { valor: "cliente", texto: "Soy cliente" },
  { valor: "empresa", texto: "Soy empresa" },
];

export default function RegistroClienteEmpresa() {
  const [tipo, setTipo] = useState<Tipo>("cliente");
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

  const manejarCambio = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setDatos({ ...datos, [name]: value });
    // Limpia el error del campo apenas el usuario empieza a escribir
    if (errores[name]) {
      setErrores({ ...errores, [name]: "" });
    }
  };

  const cambiarTipo = (nuevoTipo: Tipo) => {
    setTipo(nuevoTipo);
    setErrores({});
  };

  const handleSubmit = (e: FormEvent) => {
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
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold">Crea tu cuenta</h1>
        <p className="text-texto-suave text-sm">Elige el tipo de cuenta para registrarte</p>
      </div>

      <div
        role="group"
        aria-label="Tipo de cuenta"
        className="bg-fondo border-borde grid grid-cols-2 gap-1 rounded-md border p-1"
      >
        {tipos.map((opcion) => {
          const activo = tipo === opcion.valor;
          return (
            <button
              key={opcion.valor}
              type="button"
              onClick={() => cambiarTipo(opcion.valor)}
              aria-pressed={activo}
              className={`focus-visible:outline-primario rounded-sm py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
                activo ? "bg-superficie-alta text-texto" : "text-texto-suave hover:text-texto"
              }`}
            >
              {opcion.texto}
            </button>
          );
        })}
      </div>

      {/* noValidate: los errores los muestra el formulario, no el navegador */}
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        {tipo === "cliente" ? (
          <>
            <Input
              label="Nombre completo"
              name="nombre"
              autoComplete="name"
              value={datos.nombre}
              onChange={manejarCambio}
              placeholder="Tu nombre y apellido"
              error={errores.nombre}
            />
            <Input
              label="Teléfono"
              type="tel"
              name="telefono"
              autoComplete="tel"
              value={datos.telefono}
              onChange={manejarCambio}
              placeholder="Tu número"
              error={errores.telefono}
            />
          </>
        ) : (
          <>
            <Input
              label="Nombre de la empresa"
              name="empresa"
              autoComplete="organization"
              value={datos.empresa}
              onChange={manejarCambio}
              placeholder="Tienda El Punto"
              error={errores.empresa}
            />
            <Input
              label="NIT o documento"
              name="nit"
              value={datos.nit}
              onChange={manejarCambio}
              placeholder="900123456-7"
              error={errores.nit}
            />
            <Input
              label="Dirección del local"
              name="direccion"
              autoComplete="street-address"
              value={datos.direccion}
              onChange={manejarCambio}
              placeholder="Calle 15 # 4-20"
              error={errores.direccion}
            />
          </>
        )}

        <Input
          label="Correo electrónico"
          type="email"
          name="correo"
          autoComplete="email"
          value={datos.correo}
          onChange={manejarCambio}
          placeholder="tu@correo.com"
          error={errores.correo}
        />
        <PasswordInput
          label="Contraseña"
          name="password"
          autoComplete="new-password"
          value={datos.password}
          onChange={manejarCambio}
          placeholder="Mínimo 6 caracteres"
          error={errores.password}
        />

        <Button type="submit" className="mt-2">
          {tipo === "cliente" ? "Registrarme como cliente" : "Registrar mi empresa"}
        </Button>
      </form>

      {/* Los mismos enlaces que el login, en el mismo orden y estilo */}
      <div className="flex flex-col gap-2 text-sm">
        <Link
          href="/login"
          className="text-primario focus-visible:outline-primario self-start rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          ¿Ya tienes cuenta? Inicia sesión
        </Link>
        <Link
          href="/recuperar"
          className="text-primario focus-visible:outline-primario self-start rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          ¿Olvidaste tu contraseña?
        </Link>
        <Link
          href="/"
          className="text-texto-suave focus-visible:outline-primario self-start rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
