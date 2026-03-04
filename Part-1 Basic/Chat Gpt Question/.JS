// Question - 2
let a = 5
let b = '5'
console.log(a == b) // true
console.log(a === b) // false

// Question - 3
console.log(typeof (NaN)) // number
console.log(typeof (null)) // object

// Question - 4
console.log(3 + 2 + '7' - 1) // () ** * / % + -
// console.log(5+'7'-1) // 57-1 = 56

// Wtf ? 
console.log('7' + 1) // we can add string and int to each Other !

// Question 5 
let num = 7
if (num & 1) {
    console.log('True')
} else {
    console.log('False')
}
// Question 6
let x = 'abc' * 3
// console.log('abc'*3) // NaN
console.log(isNaN(x)) // true
console.log(Number.isNaN(x)) // true

// Question 7 
let result = 10 + 5 * 2 - (4 / 2);
console.log(result); // 10+5*2-2
// 10 + 10 - 2
// 20 - 2  = 18

// Question 8
{
    let k = 10;
    const j = 10;
    // var m = 10;
}
// console.log(m)


// Question 9
let l = 5;
let m = l++;
// console.log(l, m); (6,5) 

let str = 'hello';
console.log(str[5]); // undifined 

// let string = 'Xyo'
// console.log(string[string.length-1] == 'a'||'e'||'i'||'o'||'u')


let q; // type : undefined
let p = null;
console.log(q == p);  // true
console.log(q === p); // false : null type of object



let word = 'hello'
let box_of_vowels = 'aeiou'
let lastchar = str[str.length-1] // o
console.log(box_of_vowels.includes(lastchar))