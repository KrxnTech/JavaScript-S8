// Scope : Scope Determine the accessibility of variables / object / function from diffrent parts of the code 
// function scope 👽
// Block scope 💭
// lexical scope 🍵
// Global Scope : the uniform using variable 🔥

// Scope : Variable is going to use where in the code ?



// 1 : Function Scope - the var used in function is not go on use outside of the function the visibilty = 0


let x = 100 // Global Scope Can be use any where
function fn1() {
    let x = 1; // function Scope
    console.log('Hello')
    console.log(x) // x = 1
}
fn1()
console.log(x) // x is not defined


// function scope > global Scope