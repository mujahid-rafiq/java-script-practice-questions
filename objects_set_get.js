const User = {
    _name: "codeupscale",
    _email: "codeupscale@gmail.com",

    get name() {
        return this._name.toUpperCase();
    },

    set email(value) {
        this._email = value;
    }
};

const mujahid = Object.create(User);

// console.log(mujahid.name);  
// console.log(mujahid._email); 

mujahid.email = "newemail@gmail.com";
console.log(mujahid._email);