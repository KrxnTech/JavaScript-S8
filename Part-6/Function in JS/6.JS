// Lexical Scope 🔥

// Concept of Nested function

function outer_fn() {
    let x = 5
    let y = 6
    function inner_fn() {
        let a = 10 // reverse is not define 
        console.log(x)
        console.log(y)
    }
    inner_fn() // 5 : Scope is inside only We cant call it outside 🤔
}

outer_fn() // No change
console.log(a)
inner_fn() // Error No scope 