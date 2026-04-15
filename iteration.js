// for (let i=0; i<=10; i++){
//     const element=i

//     if(element===5 ){
//         console.log("the element is 5")
//     }
//     console.log(element)
// }

// for (let i=0; i<=10; i++){
//     console.log(`the outer loop value of the i is ${i}`)
//     for(let j=0; j<=10; j++){
//         // console.log(`the inner loop value of the j is ${j}`)
//         console.log(`${i} * ${j} = ${i*j}`)
//     }
// }

// for(let i=1; i<=10; i++){
//     console.log(`the outer loop is ${i} `)
//     for(let j=1; j<=10; j++){
//         console.log(`${i} * ${j} = ${i*j}`)
//     }
// }


// for(let i=1; i<=10; i++){
//     console.log(`the outer loop is ${i} `)
//     for(let j=1; j<=10; j++){
//         console.log(`${i} * ${j} = ${i*j})`)
//     }       }

// let myArray=["mujahid","amar","zain"]
// // console.log(myArray.length)  
// for(let i=0; i<myArray.length; i++){
//     const element= myArray[i]
//     console.log(element)
// }

// for(let i=1; i<=20; i++){
//     if(i===5){
//         console.log(`dected 5`)
//         break

//     }
//     console.log(`the value of i is ${i}`)
// }


// .......................................dected value..............................................

// for(let i=1; i<=20; i++){
//     if(i===10){
//         console.log(`dected 10`);
//         continue;
//     }

//     console.log(`the value of i is ${i}`)
// }


// ...................................while and do while.........................................................

// let index=0;
// while(index<=10){
//     console.log(`the value of index is ${index}`)
//     index= index+2

// }


// let myArry=["mujhaid","amar","zain"]
// let arr=0
// while(arr<myArry.length){
//     console.log(`the value of my arrray is ${myArry[arr]}`)
//     arr=arr+1
 

    
// }


// ................................... do while.........................................................


// let score=1;
// do{
//     console.log(`the score is ${score}`)
//     score++;

// }
// while(score<=10)







// const myCoding=[
//     {
//         languageName:"java scripit",
//         filName:"c derive"
    
//     },
//     {
//         languageName:"python",
//         filName:"d derive"
    
//     },
//     {
//         languageName:"nest js",
//         filName:"d derive"
    
//     },
// ]

// myCoding.forEach( (item)=>{
//   console.log(  item.languageName)

// })



const userData=[

    {
        userName:"Mujahid",
        userField:"development",
        userSeatNo:2
    },
    
    {
        userName:"Ali",
        userField:"PMO",
        userSeatNo:5
    },
    
    {
        userName:"Mohsin",
        userField:"Ai",
        userSeatNo:4
    },
]

userData.forEach( (item)=>{
    console.log(`the user name is ${item?.userName}  filed is ${item?.userField}  seat no ${item?.userSeatNo}`)

})