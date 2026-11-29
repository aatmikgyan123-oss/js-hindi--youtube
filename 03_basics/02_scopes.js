// var c = 300
let a = 300

if (true) {
    let a = 10
    const b = 20
   var c = 30
//    console.log("INNER: ", a);
   
}

// console.log(a);
// console.log(b);
// console.log(c);

function one(){
    const username = "Aatmik"

    function two(){
        const website = "Youtube"
        console.log(username);
    }
    // console.log(website);
    
    // two()
}

one()

if ( true ) {
    const name = "Aatmik"
    if (name === "Aatmik") {
        const website = " youtube"
        // console.log(name + website);
    }
    // console.log(website);
    
}
// console.log(name);

// +++++++++++++++++++++++++ interesting ++++++++++++++++++++++++++++++

addone(5)
function addone (num){
    return num + 1
}


addtwo(5)
const addtwo = function(num){
    return num + 2
} // expression function
