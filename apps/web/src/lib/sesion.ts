'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { buscarUsuarioPorRol, type Rol } from '@/lib/mock/usuarios';

const COOKIE_SESION = 'nearshop_rol';

export async function iniciarSesion( rol: string ) {
    const usuario = buscarUsuarioPorRol(rol);
    if (!usuario) {
        redirect('/login');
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