// Returing of function : higher order function Deep Dive


function OddEvenFactory(req) {
    if (req == 'odd') {
        let odd = function(n) {
            console.log(n%2!=0)
        }
        return odd
    }
    else if (req == 'even') {
        let even = function(n) {
            console.log(n%2==0)
        }
        return even
    }
    else {
        console.log('Invalid Input')
    }
}

let req = 'odd' // input
let func = OddEvenFactory(req)
func(5) // true
