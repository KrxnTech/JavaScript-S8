// Function in js 🔥
// Block of Code : Performe a Specific Work 
// Call To Run

// Syntax : 💓

// Function Defination : We are telling to Js that Function Created !

// Function Keyword Function-name ( ) {
// do Something Code } 

// function call (Using the function) : function-name( )




// function Defination 👽
// function Code 😊
// function Call 🔥


function Greet_name() { // function Defination
    // Function Code
    console.log('Hello Bro 🍵')
}
// function Call 3 times
Greet_name()
Greet_name()
Greet_name()


function Avg_number(a, b, c) {
    return (a + b + c) / 3
}
console.log(Avg_number(2, 2, 2))
console.log(Avg_number(11.5, 12.5, 13.5))

// Sum of array element !
function Sum_of_array_element(Number_array) {
    let sum = 0
    for (let i = 0; i < Number_array.length; i++) {
        sum = sum + Number_array[i]
    }
    return sum
}
console.log('Sum : ', Sum_of_array_element([1, 2, 3, 4, 5])) // 15


// Print number
function number_printer() {
    for (let i = 1; i <= 5; i++) {
        console.log(i)
    }
}
number_printer()



// Condtional statement in function 
function child_condition(age) {
    if (age >= 18) {
        console.log('Boy is Adult')
    } else {
        console.log('Boy is not Adutl')
    }
}
child_condition(17) // 😊