class user{
    constructor(usrname,email,password){
        this.usrname=usrname;
        this.email=email;
        this.password=password

    }


    encryptedPassword(){
        return `${this.password}abc`
    }

    changeUserName(){
        return `${this.usrname.toUpperCase}`
    }
}

const mujahid=new User("React Developer-Remote","sara.khan@optimusfox.com","123")
console.log(mujahid.encryptedPassword)
console.log(mujahid.changeUserName)



