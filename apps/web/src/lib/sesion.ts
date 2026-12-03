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

    const almacen = await cookies();
    almacen.set(COOKIE_SESION, usuario.rol, { httpOnly: true, sameSite: 'lax', path: '/' });
    redirect(`/${usuario.rol}`);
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