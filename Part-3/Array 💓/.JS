
// A R R A Y 🔥 

let name = "Aman";
console.log(name[0]); // A

let array = ["Aman" , "Atul" , "Aryan" , "Ajay"]
console.log(array[0]) // Aman



// Visualization 🤔
let nums = [2,4,6,8,10];
for (let i=0;i<nums.length;i++) {
  console.log(`${nums[i]} is at index ${i}`);
}


// Diff way of writing Array Yaar
let number_data_type_array = [10,20,30,40,50]
let string_data_type_array = ["Aman" , "Atul" , "Aryan" , "Ajay"];
let mix_data_type_array = [10,"Aman",5.5,true]; // 5.5 is number no Float in js


// Question
let Array = [10,"Atul",5.5,true];
for(let i=0;i<Array.length;i++) {
  console.log(typeof(Array[i])); // number string number boolean ⭐
}


// Empty Array 
let empty_array = [] // truthy !
console.log(typeof(empty_array)) // object type


// length of array
console.log(array.length)


// Amazing slicing concept in array 🧠
let words = ["Shradha" , "Aman"]
console.log(words[0][0]) // S
console.log(words[0][1]) // h


// String is immutable (Na change hone wala 💪) and Array is mutable (change hone wala 👽)
let word = ['Shradha', 'Aman', 'Atul','Begula'];
word[0] = 'Suresh';
console.log(word); // ["Suresh", "Aman", "Atul", "Begula"]


let fruit = ['banana','apple','lichi','orange']; // length : 4
fruit[10] = 'daal chawla';
console.log(fruit) // now length : 11



