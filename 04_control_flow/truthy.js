const UserEmail = []

if (UserEmail){
    console.log("Got user Email");
} else {
    console.log("Dont have User email");
}

// falsy value
// bignt , "",null,undefined,NaN,0,-0,false

// truthy values 
// "0",'false, " ", function(){},[],{}

if (UserEmail.length === 0){
    console.log("Array is empty")
}

const empyObject = {}
if (Object.keys(empyObject).length === 0) {
    console.log("Object is empty");
    
}

// Nullish Coalescing Operator (??): null undefined 
let va1;
val1 = 5 ?? 10
val1 = null ?? 10
val1 = undefined ?? 10
val1 = null ?? 10 ?? 20


// console.log(val1);

// Terniary Operator

// condition ? true : false

const IceTeaPrice = 100
IceTeaPrice >= 80 ? console.log("Greater than 80") : console.log("Less than 80");


