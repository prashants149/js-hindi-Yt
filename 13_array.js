const  myArray = [0,1,2,3,4,5]  // js me arrray resizable and mix of data type hota ahi
console.log(myArray[3]);

//  array method
myArray.push(6)
myArray.pop()


//myArray.unshift(9) // ye value ko array me add first krta hai but ye optimize nahi hai w ki pure value ko 1 shipt hona gota hai
//myArray.shift()  it removes the value from the array in starting 
//console.log(myArray);
//console.log(myArray.includes(9));
//console.log(myArray.indexOf(4));
const newArr = myArray.join()  //it change the type of Array
console.log(newArr)
console.log(typeof newArr)

// slice, splice  
console.log("A",myArray);

const myn1 = myArray.slice(1, 3)

// slice me range print nahi hoti but  splice me hoti hai 
// orginal array me bhi change hota if we use splice then it change orginal array but slice does not change

//console.log(myn1)

//console.log("B ", myArray);

const myn2 = myArray.splice(1, 3)
//console.log(myn2)
//console.log("C ", myArray);


//   array part 2
const marvel_heros = ["thor", "Ironman", "spiderman"]
const dc_heros = ["superman", "flash", "batman"]

//marvel_heros.push(dc_heros)
//console.log(marvel_heros);  // array ke andar array aagaya means array ko as a data leleya
//console.log(marvel_heros[3][2]); // yaha pe agar acces krna hai toh aiese kena hoga jo ki acha syntex nahi hai

const allHeros = marvel_heros.concat(dc_heros)  // cocat ek naye arry pe work krta hai even push existing array pe work kr leta hai

console.log(allHeros);   

//spread operator

const all_new_heros = [...marvel_heros,...dc_heros]
console.log(all_new_heros);

const another_array = [1,2,3,[4,5,6],7,[8,9,[4,5]]]
const real_aanother_array = another_array.flat(Infinity)  // automatic sare element ko rap kr ke de deya jaha pe infinity pass keya hu waha pe acttual depth pass krni hoti hai 
console.log(real_aanother_array);

console.log(Array.isArray("Prashant"))  // here we can ask question 
console.log(Array.from("Prashant"))  // yaha pe maie isko array me conver kr deya
console.log(Array.from({name : "Prashant"})) // intresting it returns empity array because it can not convert 


let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1, score2, score3));  



