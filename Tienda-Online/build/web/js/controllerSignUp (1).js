import { User } from './user.js';
import { signUp } from './user-logic.js';
import { EMAIL_PATTERN, showFieldError, clearFieldError, showBox, hideBox } from './ui.js';

// Página a la que se va tras registrarse
const NEXT_PAGE = 'sign-in.html';
// Clave de sessionStorage con el email recién registrado (la lee controllerSignIn.js)
const SIGNUP_EMAIL_KEY = 'signupEmail';

/**
 * Sign Up Form JavaScript controller.
 * Valida con las reglas que están en sign-up.html (required, minlength, pattern, title),
 * crea un objeto User y lo envía en JSON al servidor, que lo guarda en la tabla user.
 * La única regla que el HTML no puede expresar es que las dos contraseñas coincidan.
 * El formato del email se comprueba con EMAIL_PATTERN, el mismo que usa sign-in.
 * @type SignUpFormController
 */
class SignUpFormController {

    /**
     * Obtiene los elementos de la página y registra los eventos.
     */
    constructor() {
        // Elementos de la vista
        this.form = document.getElementById('signupForm');
        this.fields = Array.from(this.form.querySelectorAll('input'));
        this.passwordInput = this.form.elements['password'];
        this.confirmInput = this.form.elements['confirm'];
        this.termsInput = this.form.elements['terms'];
        this.submitButton = this.form.querySelector('.signup-btn');
        this.successMessage = document.getElementById('successMessage');
        this.formError = document.getElementById('formError');

        // Eventos
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        for (const input of this.fields) {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearError(input));
        }
        // La casilla de términos se valida en cuanto se marca o desmarca
        this.termsInput.addEventListener('change', () => this.validateField(this.termsInput));
        // Si cambia la contraseña y ya hay confirmación escrita, se vuelve a comprobar
        this.passwordInput.addEventListener('input', () => {
            if (this.confirmInput.value !== '') {
                this.validateField(this.confirmInput);
            }
        });
    }

    // ---------- Validación (reglas leídas del HTML) ----------

    /**
     * Valida un campo con las reglas de su HTML y muestra u oculta su error.
     * @param {HTMLInputElement} input
     * @returns {boolean} true si es válido
     */
    validateField(input) {
        if (input === this.confirmInput) {
            this.checkPasswordsMatch();
        }
        const message = this.getValidationError(input);
        if (message) {
            showFieldError(input, message);
            return false;
        }
        clearFieldError(input);
        return true;
    }

    /**
     * Devuelve el mensaje de error de un campo según sus atributos HTML, o '' si es válido.
     * @param {HTMLInputElement} input
     * @returns {string}
     */
    getValidationError(input) {
        // Error propio puesto con setCustomValidity (contraseñas distintas)
        if (input.validity.customError) {
            return input.validationMessage;
        }
        const isCheck = input.type === 'checkbox';
        // Las contraseñas no se recortan: los espacios cuentan
        const value = (input.type === 'password' || isCheck) ? input.value : input.value.trim();
        const name = this.getFieldName(input);

        if (input.required && (isCheck ? !input.checked : value === '')) {      // required
            return isCheck ? 'Debes marcar esta casilla' : `${name} es obligatorio`;
        }
        if (!isCheck && value === '') {                                          // opcional y vacío
            return '';
        }
        if (input.type === 'email' && !EMAIL_PATTERN.test(value)) {              // mismo patrón que sign-in
            return 'Introduce un email válido';
        }
        if (input.minLength > 0 && value.length < input.minLength) {             // minlength
            return `${name}: mínimo ${input.minLength} caracteres`;
        }
        if (input.pattern && !new RegExp(`^(?:${input.pattern})$`).test(value)) { // pattern + title
            return input.title || `${name} no tiene un formato válido`;
        }
        return '';
    }

    /** Nombre legible de un campo: el texto de su <label>. */
    getFieldName(input) {
        const label = document.querySelector(`label[for="${input.id}"]`) ?? input.closest('label');
        return (label?.textContent.trim()) || input.name;
    }

    /**
     * Comprueba que "Confirmar contraseña" coincide con "Contraseña".
     * setCustomValidity pone un error propio en el campo (HTML no puede comparar dos campos).
     */
    checkPasswordsMatch() {
        const differs = this.confirmInput.value !== ''
            && this.confirmInput.value !== this.passwordInput.value;
        this.confirmInput.setCustomValidity(differs ? 'Las contraseñas no coinciden' : '');
    }

    /** Quita el error de un campo y el aviso general. */
    clearError(input) {
        clearFieldError(input);
        hideBox(this.formError);
    }

    // ---------- Envío ----------

    /**
     * Envío del formulario: valida y guarda en la base de datos.
     * Tras registrarse guarda el email en sessionStorage para que sign-in lo rellene.
     * @param {Event} e
     */
    async handleSubmit(e) {
        e.preventDefault();               // evita que el formulario recargue la página
        hideBox(this.successMessage);
        hideBox(this.formError);

        // Se validan todos los campos (sin cortar en el primero) para mostrar todos los errores
        const results = this.fields.map(input => ({ input, ok: this.validateField(input) }));
        const firstInvalid = results.find(r => !r.ok);
        if (firstInvalid) {
            firstInvalid.input.focus();   // el foco va al primer campo incorrecto
            return;
        }

        // Mientras se espera la respuesta, el botón queda bloqueado
        this.submitButton.disabled = true;
        try {
            const user = this.buildUser();
            await signUp(user);
            try {
                sessionStorage.setItem(SIGNUP_EMAIL_KEY, user.email);
            } catch (error) {
                // sin sessionStorage, sign-in simplemente no se rellena
            }
            showBox(this.successMessage, 'Cuenta creada. Te llevamos al inicio de sesión...');
            setTimeout(() => { window.location.href = NEXT_PAGE; }, 1500);
        } catch (error) {
            showBox(this.formError, error.message);
            this.submitButton.disabled = false;
        }
    }

    /**
     * Crea el objeto User con los datos del formulario.
     * El id va a null: lo asigna MySQL (AUTO_INCREMENT) al insertar.
     * @returns {User}
     */
    buildUser() {
        const value = (name) => this.form.elements[name].value.trim();
        return new User(
            null,
            value('firstName'),
            value('lastName'),
            value('middleInitial'),
            value('street'),
            value('city'),
            value('state'),
            Number(value('zip')),
            value('phone'),
            value('email'),
            this.passwordInput.value          // la contraseña no se recorta
        );
    }
}

// Arranque: se crea el controlador cuando la página ya está cargada
new SignUpFormController();
