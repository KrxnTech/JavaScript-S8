// Create a function which return the sum of number from 1 to n
function Sum_return(n) {

    // logic of sum from 1 to n
    let sum = 0 
    for(let i=1 ; i<=n ; i++) {
        sum = sum + i
    }
    return sum
}

console.log(Sum_return(5)) // function call 🔥