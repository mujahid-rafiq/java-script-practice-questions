function outer(){
    const a=10;

    function innerOne(){
        const b=15;
        console.log(`the inner one value is ${b}`)
        // console.log(`the outer scope value is ${outer}`)
    }

    function innerTwo(){
        const c=20;
        console.log(`the inner two value is ${c}`)
    }
    innerOne()
    innerTwo()
}
outer();