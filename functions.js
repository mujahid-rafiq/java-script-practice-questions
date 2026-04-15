// function addTwoNumbers(a, b) {
//     let result = a + b;
//     return result;
// }
// const result=addTwoNumbers(5, 10);
// console.log(result)



function loginUserMessage(userName){
    if(!userName){
        console.log("Please provide a username");
        return
    }
    return `${userName} has logged in`
}
loginUserMessage("mujahid")
 


// function logOut(user){
//     return`${user} has logged out`
// }

// logOut("mujahid")
// console.log(logOut("mujahid"))


// function paymentMethod(method){
//     if(method === undefined){
//         console.log("Please select a payment method")
//         return;
//     }

//     return `${method} is selected as a payment method`

// }
// console.log(paymentMethod())