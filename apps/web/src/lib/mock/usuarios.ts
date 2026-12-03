export type Rol = 'admin' | 'cliente' | 'empresa';

export type Usuario = {
  id: number;
  nombre: string;
  correo: string;
  rol: Rol;
};

export const usuarios: Usuario[] = [
    { id: 1, nombre: 'Gabriela Orozco Tanco', correo: 'uwugaby2@example.com', rol: 'admin' },
    { id: 2, nombre: 'Alonso Jeremias', correo: 'alonso.jeremias@example.com', rol: 'cliente' },
    { id: 3, nombre: 'María González', correo: 'maria.gonzalez@example.com', rol: 'empresa' }
];

export function buscarUsuarioPorRol(rol: string | undefined) {
  return usuarios.find((usuario) => usuario.rol === rol);
}

export function buscarUsuarioPorCorreo(correo: string) {
  const correoNormalizado = correo.trim().toLowerCase();
  return usuarios.find((usuario) => usuario.correo.toLowerCase() === correoNormalizado);
}