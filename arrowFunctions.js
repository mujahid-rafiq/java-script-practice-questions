// const user={
//     userName: "Mujahid",
//     price: 1000,   

//     welComemessage:function(){
//         console.log(`welcome ${this.userName} to our website`)
//         console.log(this)
//     }
// }

// user.welComemessage();
// user.userName="Ali";
// user.welComemessage();
  

// function practice(){
//     console.log(this)
// }
// practice();


// const test=()=>{
//     console.log(this)
// }
// test();


// if we used curly braces in the function then it is must to use return .if we used paranthises then we do not used return in the function as belwo.
// const add=(num1,num2)=>{
//     return num1+num2;
// }
// console.log(add(5,10));


// if we used paranthises then we do not used return in the function as belwo.

// const sub=(num1,num2)=> (num1-num2)
// console.log(sub(10,5))


// IIFE (Immediately Invoked Function Expression) is a function that is executed immediately after it is defined. It is a common JavaScript design pattern used to create a new scope and avoid polluting the global namespace.

(function (){
    console.log("this is IIFF function")
}

)();



