// const userData={
//     name:"John",
//     age:30,
//     city:"New York"
// }

// userData.name="Jane";
// console.log(userData)
// Object.freeze(userData);
// userData.age=35;


// const user= new Object();
// const newUser={}
// newUser.name="johan",
// newUser.id="1234",
// newUser.email="newuser@example.com"
// console.log(newUser)


// const employeeOne={
//     name:"John",
//     age:30,
//     department:"Sales"
// }

// const employeeTwo={
//     name:"Jane",
//     age:25,
//     department:"Marketing"
// }

// const result = Object.assign({},employeeOne,employeeTwo);
// console.log(result)


const course={
    title:"JavaScript Basics",
    instructor:"John Doe",
    duration:"4 weeks"  

}


const {title,instructor,duration=cs}= course;
console.log(cs)
