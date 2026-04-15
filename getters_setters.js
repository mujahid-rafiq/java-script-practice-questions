class User {
    constructor(username, password, email) {
        this.username = username;
        this.password = password;
        this.email = email;
    }

    // Getter for email
    get email() {
        return this._email.toUpperCase();
    }

    // Setter for email
    set email(value) {
        this._email = value;
    }

    // Getter for password
    get password() {
        return `${this._password} newpassword`;
    }

    // Setter for password
    set password(value) {
        this._password = value;
    }
}

const mujhaid = new User(
    "mujahid.rafiq@gmail.com",
    "123",
    "mujahid@gmail.com"
);

console.log(mujhaid.password);
console.log(mujhaid.username);
console.log(mujhaid.email);