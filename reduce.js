// commonly used in shoping or carts to sum the values and price of the items

// const myNUms=[1,2,3,4]
// const newNumsAre=myNUms.reduce( (acc,currval)=> acc+currval,0)
// console.log(newNumsAre)


// const myNums=[1,2,4,5];
// const myTotal=myNums.reduce(function (acc,currval){
//     console.log(`acc: ${acc} currval: ${currval}`)
//     return acc+currval;
// },0)
// console.log(myTotal)


// ..................................with arrow function.......................................................
// const numbers=[2,3,4,5]
// const totalNumber=numbers.reduce( (acc,currval)=> acc+currval,0)

// console.log(totalNumber)


const shoppingCart=[
    {
        itemNAme:'toothPaste',
        price:243
    },
     {
        itemNAme:'detergents',
        price:320
    },
     {
        itemNAme:'drinks',
        price:343
    },
     {
        itemNAme:'hugar',
        price:433
    },

]
const totalPrice=shoppingCart.reduce( (acc,item)=> acc+item.price,0)
console.log(totalPrice)