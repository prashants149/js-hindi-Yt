/*let a = 300
const b = 400
var c = 200*/

var c = 20  // prob it only print inside the scope value

if (true) { // curley bracess ke andar jo aa raha hai that is the scope
    let a = 300
    const b = 400
    var c = 200



}


//console.log(a)
//console.log(b)
//console.log(c)

// nested scope when we write scope ke andar scope 


// intresting hai ye dono function likhane ka ek method hai 1 vale insilization se pshele acces kr skta hu but 2 wale error ayega e ki valu ek varibbale me store keya hu so inislization se pahele acces nahi kr skta hu

console.log(addone(5))
function addone(num){
    return num + 1
}

addTwo(5)
const addTwo = function(num){
    return num + 2
}