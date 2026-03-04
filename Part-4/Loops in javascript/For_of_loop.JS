// Use to access the element of iterables like Array or string 😭🤦

let fruits = ['mango' , 'orange' , 'banana' , 'cherry' , 'apple']
for (fruit of fruits) {
    console.log(fruit)
}

// for charcter 

for (char of "apnacollege") {
    console.log(char)
}


// Nested for of loops
let row_1 = [1,2,3]
let row_2 = [4,5,6]
let row_3 = [7,8,9]
let row_4 = ['*','#',0]
let number_dail = [row_1,row_2,row_3,row_4]
for (x of number_dail) {
    for (y of x) {
        console.log(y)
    }
}