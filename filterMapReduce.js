// const myNums=[1,2,3,4,5,6,7,8,9,10];
// const newNums=myNums.filter( (num)=> num>4)
// console.log(newNums)


// const myArray=[1,2,3,4,5,6,7,8,9,10];
// const newNum=myArray.filter( (num)=>{
// return num > 4


// })
// console.log(newNum)

// const arrayOfNumbers=[1,2,3,4,5,6,7,8,9,10,11];
// // const newArrayOfNums=arrayOfNumbers.push()
// const newArrayOfNumbersAre=arrayOfNumbers.filter( (num)=> num >4)
// console.log(newArrayOfNums)





const booksRecord = [
    { bookName: "JavaScript Basics", authorName: "John Smith", bookPrice: 500, bookEdition: 1, bookGenre: "Programming" },
    { bookName: "Python for Beginners", authorName: "Alice Brown", bookPrice: 700, bookEdition: 2, bookGenre: "Programming" },
    { bookName: "React Mastery", authorName: "John Smith", bookPrice: 900, bookEdition: 1, bookGenre: "Web Development" },
    { bookName: "Data Science Intro", authorName: "David Lee", bookPrice: 1200, bookEdition: 3, bookGenre: "AI" },
    { bookName: "Machine Learning", authorName: "Alice Brown", bookPrice: 1500, bookEdition: 2, bookGenre: "AI" },
    { bookName: "Advanced JavaScript", authorName: "John Smith", bookPrice: 800, bookEdition: 2, bookGenre: "Programming" },
    { bookName: "HTML & CSS Guide", authorName: "Mark Wilson", bookPrice: 400, bookEdition: 1, bookGenre: "Web Development" },
    { bookName: "NodeJS Complete", authorName: "David Lee", bookPrice: 1100, bookEdition: 3, bookGenre: "Backend" },
    { bookName: "Database Systems", authorName: "Alice Brown", bookPrice: 1000, bookEdition: 2, bookGenre: "Database" },
    { bookName: "Cyber Security Basics", authorName: "John Smith", bookPrice: 1300, bookEdition: 1, bookGenre: "Security" }
]

let filteredBooks=booksRecord.filter( (bk)=> bk.bookGenre === 'Programming' )
// let heighstPrice=booksRecord.filter( (bk)=>{return  bk.bookPrice>=1000})
console.log(filteredBooks)
// console.log(heighstPrice)

