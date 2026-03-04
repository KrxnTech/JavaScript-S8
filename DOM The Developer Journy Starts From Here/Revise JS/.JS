// // function are reusable code which can be used multiple time using function Call
// function Sayhello() {
//     return "HELLO" // Use console.log
//     console.log("HEY")
// }
// console.log(Sayhello())


// let Sum_2 = function Arith(x, y) { // Function Expression 
//     return x + y
// }
// try {
//     console.log(Arith(2, 2)) // Arith is not defined
// }
// catch {

//     console.log(Sum_2(2, 2)) // Work
// }

// function AVG(a , b , c) { // Parameters
//     return (a+b+c) / 3
// }
// console.log(AVG(3,a=2,2)) // arguments

// function add(a,b) {
//     console.log(a+b) // in the case of console 
// }
// let result = add(2,3)
// console.log(result) // undefined


// function square(num) {
//   return num * num;
// }

// let a = square(5);  // What is num here? → parameter
// console.log(a);     // What is 5 here?   → argument


// Arrow function Concepts : Syntax Shorter | Use full in Callbacks
const greet = (name) => {
    return "HELLO" + name // Syntax for long code 
}
console.log(greet("KRISHNA"))

const square = (n) => n*n // Arrow function Syntax 
console.log(square(2)) // if Minor Expressions are there


const ClgName = (name) => {
    return `My Clg name is ${name}`
}
console.log(ClgName("GIT"))

// const_data_type function_name = (Asking for Paramter) => {
//     return "HELLO WOLRD"
// }   
// console.log(const_data_type())

// Higher order function ❓

// A Higher Order Function is a function that:
// Takes another function as an argument
// OR Returns a function

