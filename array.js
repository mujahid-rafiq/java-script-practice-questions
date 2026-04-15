// const myArray=[1,2,3,4,5];
// console.log(myArray);
// myArray.push(6);
// console.log(myArray);
// myArray.push(7,8,9);
// console.log(myArray);
// myArray.pop();

// myArray.shift(3);
// console.log(myArray.indexOf(2));


// let array = [1,2,3,4,5,6,7,8];
// let result = array.slice(2,6);
// console.log(result);

// let array = [1,2,3,4,5,6,7,8];
// let result = array.splice(2,3);
// console.log(result);
// console.log(array);


// const array=[1,2,3,4,5,6,7,8];
// const result= array.splice(4,7);
// console.log(result);
// console.log(array);

// const arrayOne=[1,2,3,4,5];
// const arrayTwo=[6,7,8,9,10];
// const result = arrayOne.concat(arrayTwo);
// console.log(result);



// const combineArray= [...arrayOne,...arrayTwo];
// console.log(combineArray);

// const magicArray=[1,2,3,[5,6,7],[4,8,9,[10,11,12]]];
// const real_array=magicArray.flat(Infinity);
// console.log(real_array);


// const score1=100;
// const score2=200;
// const score3=300;
// console.log(Array.of(score1,score2,score3));

// for(let i=0; i<=10; i++){
//     console.log(i)
// }


// for(let i=2; i<=20; i++){
//     if(i%2===0){
//         console.log(i)
//     }
// }


// for(let i=1; i<=30; i++){
//     if(i%3=== 0){
//         console.log(i)
//     }
// }

    // let array1=[2,4,6,8,10];
    // let array2=[1,3,5,7,9];
    // let mergedAray=[...array1,...array2];
    // console.log(mergedAray)

    let array=[1,4,3,7,5];
    let sortedArray=true;
    for(let i=0; i<array.length-1; i++){
        if(array[i]>array[i+1]){
            sortedArray=false
        }
    }

    console.log(sortedArray)