/**
 * Modelo de usuario en el cliente. Sus campos coinciden con la tabla user
 * y con la entidad Java User de GlassFish, así el JSON viaja sin traducciones.
 */
export class User {
    constructor(id, firstName, lastName, middleInitial, street, city, state, zip, phone, email, password) {
        this.id = id;
        this.firstName = firstName;
        this.lastName = lastName;
        this.middleInitial = middleInitial;
        this.street = street;
        this.city = city;
        this.state = state;
        this.zip = zip;
        this.phone = phone;
        this.email = email;
        this.password = password;
    }

    /**
     * Crea un User a partir del objeto que devuelve el servidor.
     * @param {Object} json
     * @returns {User}
     */
    static fromJSON(json) {
        return new User(
            json.id,
            json.firstName,
            json.lastName,
            json.middleInitial,
            json.street,
            json.city,
            json.state,
            json.zip,
            json.phone,
            json.email,
            json.password
        );
    }

    /**
     * JSON.stringify(user) llama a este método automáticamente.
     * Se omiten los campos vacíos (el id lo asigna MySQL; la inicial es opcional).
     * @returns {Object}
     */
    toJSON() {
        const data = {
            id: this.id,
            firstName: this.firstName,
            lastName: this.lastName,
            middleInitial: this.middleInitial,
            street: this.street,
            city: this.city,
            state: this.state,
            zip: this.zip,
            phone: this.phone,
            email: this.email,
            password: this.password
        };
        for (const key of Object.keys(data)) {
            if (data[key] === undefined || data[key] === null || data[key] === '') {
                delete data[key];
            }
        }
        return data;
    }

    /**
     * Datos básicos para guardar en sessionStorage (nunca la contraseña).
     * @returns {Object}
     */
    toSession() {
        return {
            id: this.id,
            firstName: this.firstName,
            lastName: this.lastName,
            email: this.email
        };
    }
}
