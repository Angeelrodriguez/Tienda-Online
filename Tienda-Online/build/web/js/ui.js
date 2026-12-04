// Utilidades de interfaz compartidas por sign-in y sign-up.

// Mismo patrón de email para sign-in y sign-up (así los dos validan igual)
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Devuelve el <span class="error"> de un campo; si no existe, lo crea.
 * Va al final de su <div class="field"> (o detrás de su <label> si es una casilla).
 * @param {HTMLInputElement} input
 * @returns {HTMLElement}
 */
function getErrorElement(input) {
    const id = `${input.id || input.name}Error`;
    let error = document.getElementById(id);
    if (!error) {
        error = document.createElement('span');
        error.id = id;
        error.className = 'error';
        error.setAttribute('role', 'alert');
        error.hidden = true;
        const field = input.closest('.field');
        if (field) {
            field.appendChild(error);
        } else {
            (input.closest('label') ?? input).insertAdjacentElement('afterend', error);
        }
    }
    return error;
}

/** Marca un campo como no válido y muestra su mensaje. */
export function showFieldError(input, message) {
    const error = getErrorElement(input);
    error.textContent = message;
    error.hidden = false;
    input.classList.add('invalid');
    input.setAttribute('aria-invalid', 'true');
}

/** Quita el error de un campo. */
export function clearFieldError(input) {
    const error = getErrorElement(input);
    error.textContent = '';
    error.hidden = true;
    input.classList.remove('invalid');
    input.removeAttribute('aria-invalid');
}

/** Muestra un aviso general (éxito o error) con un texto. */
export function showBox(box, text) {
    box.textContent = text;
    box.hidden = false;
}

/** Oculta un aviso general y lo vacía. */
export function hideBox(box) {
    box.textContent = '';
    box.hidden = true;
}
