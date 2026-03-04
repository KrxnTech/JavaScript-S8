// Higher Order function

// A function which take another function as argument .
function GreetBig(func) {
    return func()
}
GreetBig(function() {console.log('Apna College')})
// return a function .

function multipleGrret(func , n) {
    for (let i=1 ; i<=n ; i++) {
        func() // returning function 
    }
}
multipleGrret(function() {console.log('Hello')} , 4) // taking function as argument !

// let func = function() {console.log('Hello')}

func() // x
func // v