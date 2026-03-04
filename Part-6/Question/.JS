// function Smart() {
//     return 'Hello World!'
// }
// console.log(Smart())
// console.log(Smart())
// console.log(Smart())
// console.log(Smart())


// function x(x, y, z) {
//     return x + y + z
// }
// console.log(x(-3, 1, 2,)) // Positonal Argument's 


// function y(x) {
//     // consitional statement ! 
//     if (x > 0) {
//         console.log('+')
//     } else {
//         console.log('-')
//     }
// }
// y(2)


// function z(a, b) {
//     return a + b
// }
// console.log(z(z(2, 2), 3)) // function pass it self in the function


// function Case(n) {
//     if (n >= 18) {
//         return 'Adult'
//         console.log('X.com') // No Execution ?
//     }
//     else return 'Teen'
// }
// console.log(Case(19))



// {
//     let x = 10
//     const y = 10
//     var z = 10
// }
// console.log(z)


// let x = 10 // Gs
// function fn() {
//     let x = 1 // fs
//     console.log('Hello') // Hello
//     console.log(x) // 1
// }
// fn()
// console.log(x) // 10


// function shit() {
//     let string = 'Adult'
//     console.log('Adult') // Adult
// }
// // console.log(string) // Error



// function Begula() {
//     for(let i=0 ; i<5 ; i++) {
//         console.log(i)
//     }
// }
// console.log(i)


function outer_fn() {
    let x = 5 // fs
    let y = 6 // fs
    function inner_fn() {
        let a = 10; // function scope 
        console.log(x) // 5
        console.log(y) // 6
    }
    // outer boundry Scope
    // inner_fn()
}
outer_fn()