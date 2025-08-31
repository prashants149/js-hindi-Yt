const User = {
    username: "Prashant",
    price: "999",

    WelcomeMessage: function() {
        console.log(`${this.user} , welcome to website`);
        //console.log(this);
    }
}

User.WelcomeMessage()
User.username = "sam"
User.WelcomeMessage()
console.log(this);  //  empty aa jayega q ki app node enviroment ke andar hai toh global ke andar koie context hi nahi h

//function chai(){
  //  let Username = "Prashant"
    //console.log(this.Username);  // function ke andar aakr hm this use nahi kr skte hai only valid for object
//}
//chai()

/*const chai = () => {
   let Username = "Prashant"
    console.log(this.Username);  
}*/

// arrow function 
// basic syntex of arrow function () => {}
   // const addTwo = (num1, num2) => {
     //   return num1 + num2 
    //}


    //const addTwo = (num1, num2) => (num1  +  num2)
    //console.log(addTwo(3, 4))  // explicit return basicaly upar wale or isme yahi diff h ki isme return use nahi keya hai q ki ji isko 
    // curly braket nahi use keya h so if you use parenthises then we can not use return keyword
// or jab object return krna hai toh parenthise lgana hi hoga curly bracket ke baad bhi nahi toh undefined ayega
    const addTwo = (num1, num2) => ({username: "Prashant"})
    console.log(addTwo(3, 4))

