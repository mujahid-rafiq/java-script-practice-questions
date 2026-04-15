console .log("start")  
// this will go first into call stack when it will execute the call stack will be empty


setTimeout(()=>{
    console.log("setTimeOut CallBack")
})

// fourtly this will go now for execute {it is already in web api or Macro task quee } when it will execute it will be pushed to event loop and cal stack is empty now again

Promise.resolve().then(()=>{
    console.log("Promise CallBack")
})

// thirdly this will go to call stack {it is already in microtask quee} when it will execute then it pushed to evnt loop .Again call stack is empty


console.log("End") 
// secondly this will go into call stack ,when call it will execute then stack again will be free this will be pushed into event loop.
