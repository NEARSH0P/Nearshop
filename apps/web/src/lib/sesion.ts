'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { buscarUsuarioPorCorreo, buscarUsuarioPorRol, type Rol } from '@/lib/mock/usuarios';

const COOKIE_SESION = 'nearshop_rol';

export async function iniciarSesion(formulario: FormData) {
    const correo = formulario.get('correo');
    const usuario = typeof correo === 'string' ? buscarUsuarioPorCorreo(correo) : undefined;
    if (!usuario) {
        redirect('/login?error=correo');
    }
    if (usuario.rol === 'admin') {
        redirect('/login?error=rol');
    }

    await guardarSesion(usuario.rol);
}

export async function iniciarSesionAdmin(formulario: FormData) {
    const correo = formulario.get('correo');
    const usuario = typeof correo === 'string' ? buscarUsuarioPorCorreo(correo) : undefined;
    if (!usuario) {
        redirect('/admin_login?error=correo');
    }
    if (usuario.rol !== 'admin') {
        redirect('/admin_login?error=rol');
    }

    await guardarSesion(usuario.rol);
}

async function guardarSesion(rol: Rol) {
    const almacen = await cookies();
    almacen.set(COOKIE_SESION, rol, { httpOnly: true, sameSite: 'lax', path: '/' });
    redirect(`/${rol}`);
}

export async function cerrarSesion() {
    const almacen = await cookies();
    almacen.delete(COOKIE_SESION);
    redirect('/');
}

export async function obtenerUsuario() {
    const almacen = await cookies();
    return buscarUsuarioPorRol(almacen.get(COOKIE_SESION)?.value);
}

export async function exigirRol(rol: Rol) {
    const usuario = await obtenerUsuario();
    if (!usuario) {
        redirect('/login');
    }
    if (usuario.rol !== rol) {
        redirect(`/${usuario.rol}`);
    }
    return usuario;
}