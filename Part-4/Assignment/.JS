
// QUESTION - 1 : Delete the occurance : solution 🤣 Dehkna pada tha 
let array = [1,2,3,4,5,6,2,3]
let num = 2
for (let i=0; i<array.length; i++) {
    if (array[i] == num) {
        array.splice(i,1) // if we have to remove the specific element
    }
} console.log(array)


// QUESTION - 2 : number of digit 
let x = 123;
let count = 0;
while (x !== 0) {
  y = x % 10  
  count++ 
  x = Math.floor(x/10); 
} console.log(count)

// QUESTION - 3 : Sum of digit
let x = 123;
let sum = 0;
while (x > 0) {
  sum = sum + x % 10
  x = Math.floor(x/10); 
} console.log(sum)


// QUESTION - 4 : Factorial Problem
let n = 5 // var 1
let fact = 1; // var 2 
for (let i=1;i<=n;i++) {
      fact = fact * i // 1 . 2 . 6 . 24 . 120
} console.log(fact) // 120

// Question - 5 Find maximun element from array 
let array = [1,2,3,4,6,10,7,8,9,5];
let max_element = array[1] // max = 1
for (let i=0 ; i<array.length ; i++) {
    if (array[i] > max_element) {
        max_element = array[i]
    }
} console.log(max_element) // max = 10


