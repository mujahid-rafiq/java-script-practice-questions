// ther are several funcitons in js like .

// 1. Experssion Functions

// hoisted Function

// function user(){
//     console.lof("This is Hoisted Function")
// }
// user();


// Not Hoisted Function

// const newUSer=anotherUser();
//  function anotherUser(){
//     console.log("this is not hoisted Function")
// }

// anotherUser();



//2. Arrow Function

// const person=()=>{
//     console.log("THisis Arrow function")
// }
// person();


// 3. Anonymous Function or without name a function

// setTimeout(()=>{
//     console.log("thi is ananymous fucntion")

// },2000)


// 4. IIFE fucntion (immmedigetly invoked function)


//     (function(){
//         console.log("this is IIFF Function")
        
//     }
// )();

// 5. async Function

// async function fetchUser(){
//     const response= await fetch("https//:placeholder/ueres")
//     console.log("the users data is here")
// }

// 6. Constructor Function

// function SetUSer(username,email,password){
//     this.username=username;
//     this.email=email;
//     this.password=password  

// }

// SetUSer();



class User {
  constructor(username) {
    this.username = username;
  }

  logMe() {
    console.log(`USERNAME IS: ${this.username}`);
  }
}


class Teacher extends User {
  constructor(username, email, password) {
    super(username); 
    this.email = email; 
    this.password = password;
  }

  addCourse() {
    console.log(`This course was added by ${this.username}`);
  }
}

// Create instances
const mujahid = new Teacher("Saad", "saad@gmail.com", "123");
mujahid.addCourse(); 

const zain = new User("Zain");
zain.logMe(); 