let index = 0
// while (index <= 10) {
//     console.log(`Value of index is ${index}`);
//     index = index + 2
// }

/*let myArray = ['flash', "batman", "superman"]

let arr = 0
while (arr < myArray.length) {
    //console.log(`Value is ${myArray[arr]}`);
    arr = arr + 1
}

let score = 11

do {
    console.log(`Score is ${score}`);
    score++
} while (score <= 10);

*/

// 03

// for of

// ["", "", ""]
// [{}, {}, {}]  // iske andar object bhi le skte hai jo ki leya hai

const arr = [1, 2, 3, 4, 5]

for (const num of arr) {
    console.log(num);
}

const greetings = "Hello world!"
for (const greet of greetings) {
    //console.log(`Each char is ${greet}`)
    
}

// Maps

const map = new Map()  //ek tarah ka object hai and order k yaad rakhta  hai 
map.set('IN', "India")
map.set('USA', "United States of America")
map.set('Fr', "France")
map.set('IN', "India")



console.log(map);

for (const [key, value] of map) {
    // console.log(key, ':-', value);  //  destructuring keya gayya h q ki pura aaaray me aa ja raha tha so idhar key and value ko alag a;ag kr deya hu
}

const myObject = {
    game1: 'NFS',
    game2: 'Spiderman'
}

// for (const [key, value] of myObject) {  / note  for of rule se hm object ko itterate nahi kara pa rahe hai iska koie alag rule hai  
//     console.log(key, ':-', value);
    
// }