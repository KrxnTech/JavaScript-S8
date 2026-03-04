// an important question 

let greet = 'Hello';           // global scope
function changeGreet() {
    let greet = 'namaste' // function scope 
    console.log(greet)
    function innerGreet() {
        console.log(greet) // no output : No Call 🥲 : Follow nexical Scope
    }
    innerGreet() // inner fn call inside Outer fn only
}
console.log(greet) // Hello 
changeGreet() // namaste