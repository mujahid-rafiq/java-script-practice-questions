class User {
    constructor(username) {
        this.username = username
    }

    logMe() {
        console.log(`USER NAME IS ${this.username}`)
    }

    createId() {
        return `123`
    }
}

const mujahid = new User("mujahid is new user")
console.log(mujahid.createId())


class Teacher extends User {
    constructor(username,email){
        super(username)
        this.email = email
    }
}

const iphone = new Teacher("iphone","iphone@gmail.com")

console.log(iphone.createId())
iphone.logMe()



class User{
    constructor(username){
        this.username=username
        console.log(`USER NAME IS:${this.username}`)
    }

    logMe(){
        console.log(`Logged user is: ${this.username}`)
    }
}

const anotherUser= new User("THi sis new User")
console.log(anotherUser)


class Teacher extends User{
    constructor(username,email){
        super(username)
        this.email=email

    }
}

const newTeacher = new Teacher("The New Teacher is ")
console.log(newTeacher)





console.log(Math.PI)
Math.PI=5;
console.log(Math.PI)
