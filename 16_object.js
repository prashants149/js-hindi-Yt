// singleton

// object literal


//const mySym = Symbol("Key1")  // ek symbol ko declare keya hu

/*const JsUser = {
    name: "Prashant",
     mySym: "myKey1",
    age: 18,
    location: "jaipur",
    email: "mrprashantshukla149@gmail.com",
    "full name": "Prashant Shukla",
    isLoggedIn: false,
    LastLoginDays: ["Monday","Saturday"]
};*/

//console.log(JsUser.name)
//console.log(JsUser[email]) // acces nahi hoga q ki inside object name is trat as a string
//console.log(JsUser["email"])
//console.log(JsUser.full name)// we can not access full name with the use of . opperator because  contains a space, which is not allowed in dot notation.
//console.log(JsUser["full name"]);
//console.log(JsUser.mySym);  // isko print toh krwa leya but agaar yaha pe interviwer bolega sahi se knowledgr nahi h
// q ki iska data type abhi symbol nahi huwa hai
//console.log(typeof mySym);
//JsUser.age = 19 // if you need any change in the object
//console.log(JsUser.age);  
//Object.freeze(JsUser)  // ab object me kuch change nahi kr skte ho
//JsUser.email = "shuklaprahant@gmail.com"
//console.log(JsUser);

//JsUser.greeting = function() {
    //console.log( "Hello js users");
//}
//JsUser.greetingTwo = function() {
    //console.log( `Hello Js user, ${this.name}`);
//}
//console.log(JsUser.greeting());
//console.log(JsUser.greetingTwo());

/// object part 2
//in this video we will discuss about how we can declare a object with the help of constructor

//const tinderUser = new object()
const tinderUser = {}

tinderUser.id = "123abc"
tinderUser.name = "Sammy"
tinderUser.isLoggedIn = false

//console.log(tinderUser);

const regularUser = {
    email: "mrprashantshukla.com",
    fullname: {
        userfullname: {
            firstname: "Prashant",
            lastname: "Shukla"
        }
    }
}
//console.log(userfullname.fullname.userfullname.firstname);

const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "a", 4: "b"}

//const obj3 = {obj1, obj2 }  // same whai array wali  prob ki objn ke andar obj aa raha hai

//const obj3 = Object.assign({}, obj1, obj2) // when we use this assin method the we can solve the prob array ke andar aRRAY AA RAHA THA
const obj3 = {...obj1, ...obj2}  // this is also a simple method 

console.log(obj3); 

// destructure of object
const course = {
    coursename: "js in hindi",
    price: "999",
    courseInstructor: "Prashant"
}

// course.courseinstrector

/

const {courseInstructor} = course
console.log(courseInstructor);

const navbar = ({company}) => { // this is also syntex of destructuring

}

navbar(company = "hitesh")

// apis jab apna kaam kisi or pe kr dena hai toh usko api bolte hai
// apis me jo value ati hai in the form of json
/*{
    "name": "Prashant",  // in json name keys  bhi string ke jaise hi treat hota hai
    "coursename": "js in hindi",
    "price": "free"
}*/
/*{
    {},
    {},
    {} // array ke form me bhi api ata hai
}*/




