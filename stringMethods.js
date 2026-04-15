const stringname="    Methods    ";
console.log(stringname);
console.log (stringname.trim());



const url="https://codeupscale.com % posts";
console.log(url.replace("%","-"))
console.log(url.includes("mujahid"))

const companyName="code-up-scale";
console.log(companyName.split("-"))

const myAddress="123 Main Street, Anytown, USA";
console.log(myAddress.split("-"))

// concatinate string using backticks

const firstName="Mujahid";
const lastname="Rafiq";
const fullname =`my full name is ${firstName} ${lastname}`
console.log(fullname)


const data = new String("hello this is string data")
console.log(data.toUpperCase())
console.log(data.charAt(1));