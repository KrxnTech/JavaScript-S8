// // Array Refrence 🥲

// let a = [1, 2, 3];
// let b = [1, 2, 3];

// console.log(a == b);   // false
// console.log(a === b);  // false


// let ar1 = [1,2,3] // memory : 123
// let ar2 = [1,2,3] // memory : 456
// console.log(ar1 == ar2) // false
// console.log(ar1 === ar2) // false


// let ar1 = [1,2,3] // Memory : 123
// let ar2 = ar1 // ar2 = Memory : 123
// ar2.push('4','5');  
// console.log(ar1 == ar2) // true  
// console.log(ar1 === ar2) // true  
// console.log(ar1) // [1, 2, 3, "4", "5"]  
// console.log(ar2) // [1, 2, 3, "4", "5"]  


// console.log([1] === [1]); // False   
// console.log([] === []); // False  



let x = [1,2,3]
let y = x;
console.log(x===y)
x.push(4)
console.log(y)
x.pop()
console.log(y) // JO CHANGE X ME HOGA WO CHANGE Y ME BHI HOGA 🤔

// JAB NAYA ARRAY BANEGA TO WO NAYA ADD LEKE AYEGA 