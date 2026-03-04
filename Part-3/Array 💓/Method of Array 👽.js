// // METHOD USED FOR ARRAY |

// // array.push - add to end
// let array = [1,2,3,4,5];
// array.push(6)
// console.log(array)

// // array.unshift() - add to start
// let array = [1,2,3,4,5];
// console.log(array.unshift(0)); // 6 : length
// console.log(array) // [0,1,2,3,4,5]

// // array.pop() - remove the last element of array 
// let array = [1,2,3,4,5];
// console.log(array.pop()); // 5
// console.log(array) // [1,2,3,4]

// // array.shift() - remove the start element of array 
// let array = [1,2,3,4,5];
// console.log(array.shift()); // 1
// console.log(array) // [2,3,4,5]

// // array.indexOf() - return the index of element in the array
// let array = [1,2,3,4,5];
// console.log(array.indexOf(1)) // 0
// console.log(array.indexOf(2)) // 1
// console.log(array.indexOf(3)) // 2
// console.log(array.indexOf(6)) // -1


// // include - Return true / false if the value is available !
// let fruit = ['mango' , 'bananan' , 'Apple' , 'Cherry']
// console.log(fruit.includes('mango')) // true
// console.log(fruit.includes('orange')) // false


// // concat method : Merge two Array
// let array_1 = [1,2,3,4,5];
// let array_2 = [6,7,8,9,10];
// console.log(array_1.concat(array_2)) // [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]


// // reverse method : Reverse the array
// let array_1 = [1,2,3,4,5];
// let array_2 = [6,7,8,9,10];
// let final_array = array_1.concat(array_2)
// console.log(final_array.reverse()) // [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]

// // Slice method : Same a string
// let array_1 = [1,2,3,4,5];
// console.log(array_1.slice(0)) // [1, 2, 3, 4, 5]
// console.log(array_1.slice(1)) // [2, 3, 4, 5]
// console.log(array_1.slice(-1)) // 5
// console.log(array_1.slice(1,5)) // [2, 3, 4, 5]
// console.log(array_1.slice(8)) // []


// // Splice & Slice 🔥 : Slice return array copy | splice do Change in Original array 🥲
// let color = ['red' , 'yellow' , 'blue' , 'orange']
// console.log(color.slice(0,1)) // red
// console.log(color) // ['red' , 'yellow' , 'blue' , 'orange']

// let color = ['red' , 'yellow' , 'blue' , 'orange']
// console.log(color.splice(0,1)) // red
// console.log(color) // ['yellow' , 'blue' , 'orange']


// let cars = ['bmw' , 'audi' , 'toyota' , 'maruti']
// console.log(cars.slice(3)) // ["maruti"]
// console.log(cars) // ["bmw", "audi", "toyota", "maruti"]

// console.log(cars.splice(3)) //  ["maruti"] : Removing
// console.log(cars) // ["bmw", "audi", "toyota"]

// let cars = ['bmw' , 'audi' , 'toyota' , 'maruti']
// console.log(cars.splice(0,1));
// console.log(cars);

// let cars = ['bmw' , 'audi' , 'toyota' , 'maruti']
// console.log(cars.splice(1,2)); // ["audi", "toyota"]
// console.log(cars) //  ["bmw", "maruti"]

// let cars = ['bmw' , 'audi' , 'toyota' , 'maruti']
// console.log(cars.splice(0,0,'mercedec','tata'));
// console.log(cars); // ["mercedec", "tata", "bmw", "audi", ...]

// let alphabet = ['c','d','e','f'];
// console.log(alphabet.splice(0,0,'a','b'));
// console.log(alphabet); // ["a", "b", "c", "d", "e", "f"]

// let array = ['toyota' , 'xuv' , 'maruti' , 'bmw' , 'ferrari'];
// // we have to add merced before xuv ? 
// console.log(array.splice(1,0,'mercede'));
// console.log(array); // ["toyota", "mercede", "xuv", "maruti...]

// let array = ['toyota' , 'mercedec' ,  'xuv' , 'maruti' , 'bmw' , 'ferrari'];
// // we have to remove mercedec & to add G-wagon !
// console.log(array.splice(1,1,'G-wagon'));
// console.log(array)


// // sort method : Accending | Decending Order
// let number = [1,3,2,4,7,5,6,9,8,10];
// console.log(number.sort()); // [1, 10, 2, 3, 4, 5, 6, 7, 8, 9]
// // But sorting is most done by logic not by function So on number sorting will not work !
// // How sorting work ?  🤔
// // number convert to string first and on the bases of string value (asic) sorting happen 💓
// let number = ['f','c','b','e','d','g','a'];
// console.log(number.sort()) // ["a", "b", "c", "d", "e", "f", "g"]



let x = [1,2,3,4,5]
console.log(x.splice(0,0)) // []
console.log(x.splice(1,1)) // [2]
console.log(x) // [1,3,4,5]
console.log(x.splice(1,1))

