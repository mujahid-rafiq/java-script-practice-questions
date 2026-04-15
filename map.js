// const myNumbers=[1,2,3,4,5,6,7,8,9,10]
// const newNumbers=myNumbers.map( (num)=> num+10);
// console.log(newNumbers)



//............................ chaining....................

let numbers=[1,2,3,4,5,6,7,8,9,10]
let newNumbersAre=numbers
            .map( (num)=>num+10 )
            .map( (num)=> num*2)
            .filter( (num)=> num>30)
            console.log(newNumbersAre)
