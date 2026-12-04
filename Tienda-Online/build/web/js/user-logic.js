import { User } from './user.js';

// Raíz de la API REST de GlassFish.
// Cambia "Tienda-Online" por el nombre (context root) de tu proyecto web.
const API_BASE = '/Tienda-Online/webresources';
// Recurso de usuarios generado por NetBeans (UserFacadeREST, @Path("entities.user"))
const USER_URL = `${API_BASE}/entities.user`;

/**
 * fetch con un mensaje claro si el servidor no responde.
 * @param {string} url
 * @param {RequestInit} options
 * @returns {Promise<Response>}
 */
async function request(url, options) {
    try {
        return await fetch(url, options);
    } catch {
        throw new Error('No se pudo conectar con el servidor. ¿Está arrancado?');
    }
}

/**
 * Registra un usuario nuevo (INSERT en la tabla user).
 * Envía el JSON a POST entities.user. Si el servidor responde con error, lanza un Error.
 * @param {User} user
 */
export async function signUp(user) {
    const response = await request(USER_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user)          // usa User.toJSON()
    });
    if (!response.ok) {
        // 500: el servidor no da detalle (por ejemplo, email repetido o fallo de la base de datos)
        throw new Error(response.status >= 500
            ? 'No se pudo crear la cuenta. Puede que el email ya esté registrado'
            : `No se pudo crear la cuenta (error ${response.status})`);
    }
}

/**
 * Inicia sesión: comprueba email y contraseña en el servidor.
 * Espera POST entities.user/signin con {email, password}; responde 200 con el usuario
 * (sin contraseña) o 401 si los datos no son correctos.
 * @param {string} email
 * @param {string} password
 * @returns {Promise<User>}
 */
export async function signIn(email, password) {
    const response = await request(`${USER_URL}/signin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ email, password })
    });
    if (response.status === 401 || response.status === 404) {
        throw new Error('Email o contraseña incorrectos');
    }
    if (!response.ok) {
        throw new Error(`No se pudo iniciar sesión (error ${response.status})`);
    }
    return User.fromJSON(await response.json());
}
