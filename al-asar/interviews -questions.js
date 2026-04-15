// Promises (Create & Use)

const myPromise = new Promise((resolve,reject)=>{
    let success;
    if(success){
        resolve("Promise is Resolved")
    }

    else{
        reject("Promise is Rejected")
    }
})
myPromise();


// Prototype Inheritance

class Payment{
    amount(online){
        console.log("paying amount",online)

    }

}

class CreditCard extends Payment{
    amount(credit){
        console.log("paying amount by credit card",credit)
    }

}

const cc=new CreditCard();
cc.amount(1000);
cc.amount(2000);



// Callback vs Promise

function getData(callback){
    setTimeout(()=>{
        callback("Data is fetched")
    },2000)

}
getData(data);

function getData(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
          resolve("data is fetched")
        },1000)
        

    })
}
getData(); 