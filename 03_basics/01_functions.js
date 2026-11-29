function SayMyName(){
    console.log("A");
    console.log("A");
    console.log("T");
    console.log("M");
    console.log("I");
    console.log("K");
}

// SayMyName()

// function addTwoNumbers (number1, number2){
//     console.log(number1+number2);
    
// }

function addTwoNumbers (number1, number2){
//  let result = number1 + number2
//     return result
    return number1 + number2     
}
const result = addTwoNumbers(3,5)
// console.log("Result: ", result);

function loginUserMessage (username = "sam"){
    if(username === undefined){
        console.log('please enter your name');
        
    }
    return `${username} just logged in`
}

// console.log(loginUserMessage("Aatmik"))
// console.log(loginUserMessage("Aatmik"));

function caculateCartPrice (val1, val2, ...num1){
    return num1
}
// console.log(caculateCartPrice(200 , 400 , 500 , 300));

const user = {
    username:"Aatmik",
    price: 199
}

function handleObject (anyObject){ 
    console.log(`Username is ${anyObject.username} and the price is ${anyObject.price}`);
    
}

// handleObject(user)
handleObject({
    username:"sam",
    price: 399
})

const myNewArray = [200,300,400,500]

function ArraySecondValue (getArray){
    return getArray[1]
}

console.log(ArraySecondValue(myNewArray));
