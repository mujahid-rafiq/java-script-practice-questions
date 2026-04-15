function calculateBMI(weight,height){
    const bmi=weight/(height*height)
    console.log(bmi)
    if(bmi<20)
        console.log("Body Mass is underWeight ");
    else if (bmi>20 && bmi<30){
        console.log("THe Body Mass is Average")
    }
    else if(bmi>= 30 && bmi<=50){
        console.log("Body Mass is Perfect")
    }
    else{
        console.log("Please add body Mass First")
    }
}

calculateBMI(20,1.45)