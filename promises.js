// const getAllUsers=async()=>{
//    try{
//    const response= await fetch("https://jsonplaceholder.typicode.com/users")
//          const data=await response.json()
//          console.log(data)

//    }
//    catch(error){
//     console.log("error is ",error)

//    }

// }
// getAllUsers()

// while we want to direct fetch we will use ,then with callback for three

// fetch("https://jsonplaceholder.typicode.com/users")
// .then((response)=>{
//     return response.json();
// })
// .then((data)=>{
//     console.log(data)
// })
// .catch((error)=>{
//     console.log(error)
// })


// fetch("https://jsonplaceholder.typicode.com/users")
// .then((response)=>{
//     return response.json();
// })

// .then((data)=>{
//     console.log(data);
// })
// .catch((error)=>{
//     console.log(error)

// })'


// const user={
//     userName:"Mujahid",
//     companyName:"code upscale",
//     getUserData:function(){
//         console.log("user data is ")
//     }
// }
// console.log (user.userName)
// console.log(user.getUserData());

// how to create a promise

const promise = new Promise((resolve,reject)=>{
    resolve("promise is reslove")

    setTimeout(()=>{
        console.log("this is delay")
    },2000)


    // promise.then((data)=>{
    //     console.log("ok now")

    // })


})