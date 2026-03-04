// Miscellaneous Topics : 

// 1 - Arrow function 🏹

const sum = (a , b) => {
    // function Defination 
    console.log(a+b)
}


// Used as a Callback : Passing this varibale function to the Outerfunction or higher Order function as a ARGUMENT 🔥
// Assigned to a Variable 👽
// Const used 😊


const cube = (n) => {
    return Math.pow(3,3) // Smart way
}
console.log(cube(3))



const Square = (n) => {
    return n*n
}
console.log(Square(2))



// With no bracket
const square = n => {
    return n*n
}
console.log(square(2))



const Addition = (x,y) => {
    return x+y
}
console.log(Addition(2,9))