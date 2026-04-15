// 1 Encapstulation Example(Car example)

class Car{
     startEngin(){
    console.log("this is my car")
    }

    drive(){
        console.log("yes i can derive the car")
    }
}

const myCar= new Car();
myCar.drive()
myCar.startEngin();



// 1 Abstraction Example(Login form Eample)
class Login {
  login(username, password) {
    this.validateUser(username, password);
    console.log("Login successful");
  }

  validateUser(username, password) {
    console.log("Validating user...");
  }
}

const user = new Login();
user.login("admin", "1234");


// 1 Inheritense Example(employee example)

class Employee{
    work(){
        console.log("employees are working")
    }
}

class Developer extends Employee{
    code(){
        console.log("developers are writing the code")
    }
}

const d= new Developer();
d.work();
d.Developer();


// 1 Polymorphisam Example(Pay anount)
class Payment {
  pay(amount) {
    console.log("paying amount", amount);
  }
}

class CreditCard extends Payment {
  pay(amount) {
    console.log("amount is paying by credit card", amount);
  }
}

class PayPal extends Payment {
  pay(amount) {
    console.log("amount is paying by paypal", amount);
  }
}

const cc = new CreditCard();
cc.pay(1000);

const pp = new PayPal();
pp.pay(2000);



// create a functionn covering parameters and arguments

function add(a,b){
    console.log(a+b)

}

add(2,4);


const user1={
    name:"ali",
    age:22,
    showage:function(){
        console.log("the age is this")
    }
}

const user2={
    name:"zain",
    age:23,
   showage:function(){
        console.log("the age is this")
    }
}
user1.showage();
user2.name

// <.......................methoed OverRiding Example.....................>
// same method name but different implementation

class Payment{
    amount(pay){
        this.amount(pay)
        return pay;
        // console.log("painng amount ",pay)

    }


}

class creditCard extends Payment{
    amount(pay){
        this.amount(pay)
        return pay;
        // console.log("paying amount by card",pay)
    }
}
class payPaly extends Payment{
    amount(pay){
        this.amount(pay)
        return pay;
        // console.log("paying amount by paypal",pay)
    }
}

// <.......................methoed OverLoading Example.....................>
// sam method name but different parameters

class std{
    sum(inta,intb){
        return inta + intb;
    }
    sum(doublea,doubleb,doublec,doubled){
        return doublea +doubleb + doublec + doubled ;
    }
}


// <.......................Multi level inhertanse.....................>

class Bank{
    openAccount(){
        console.log("account is open ")
    }
}

class currentAccount extends Bank{
    openCurrentAccount(){
        console.log ("current account is opend")
    }
}

class savingAccount extends currentAccount{
    openSavingAccount(){
        console.log("saving account is opend")
    }
}

const userDeaiils= new savingAccount();
userDeaiils.openAccount();
userDeaiils.openCurrentAccount();
userDeaiils.openSavingAccount();


// <.......................Abstract class and Method {only ued in Java not in JS}.....................>
// abstract class is incomplete cals:
// Mean it has some method which is not implemented and it is used in its child class as well

// class Animals{
//     void sound();
// }
// class Dog extends Animals{
//     void sound(){
//         console.log("dog barks")
//     }

// }