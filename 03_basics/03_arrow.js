const  user = {
    username:"aatmik",
    price:999,

    welcomeMessage: function(){
        console.log(`${this.username}, welcome to our website`);
        // console.log(this);
        
    }
}

user.welcomeMessage()
user.username = "sam"
user.welcomeMessage()

// console.log(this);


function chai(){
    let username = "Aatmik"
    console.log(this.username);
}
// chai()

const chai = function (){
     let username = "Aatmik"
    console.log(this.username);
}

const chai = () => {
     let username = "Aatmik"
    console.log(this);
}

// chai()

// const addTwo = (num1,num2) => {
//     return num1 + num2
// } // expicit return

// const addTwo = (num1,num2) =>  num1 + num2// implicit return
const addTwo = (num1,num2) =>( {username: "Aatmik"})

console.log(addTwo(3,4));
