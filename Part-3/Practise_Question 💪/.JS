//  Q1
let msg = "help!";
console.log(msg.trim().toUpperCase());


// 2 predict the output
let name = "ApnaCollege";
console.log(name.slice(4,9)) // Colle
console.log(name.indexOf('na')) // 2
console.log(name.replace('Apna' , 'Our')) // OurCollege


// 3 Method chaining ... 💪💪
let seperate = "College";
console.log(seperate.replace('l','t').replace('l','t'))


// another logic
let name = "Apnacollege";
// Seperate
let new_name = (name.slice(4)); 
console.log(new_name) // college
// replace
let replace_string = (new_name.replace('l','t'));
let again_replace_string = replace_string.replace('l','t')
console.log(again_replace_string);




// Practise Question !

let start = ['january' , 'july' , 'march' , 'august']; 
// we have to convert to this 
let final = ['july' , 'june' , 'march' , 'august']; 

console.log(start.shift())
console.log(start)

console.log(start.shift())
console.log(start)

console.log(start.unshift('june'))
console.log(start)

console.log(start.unshift('july'));
console.log(start)


// do this above question Using Splice method !
let start = ['january' , 'july' , 'march' , 'august']; 
let final = ['july' , 'june' , 'march' , 'august']; 
console.log(start.splice(0,2)) // ["january", "july"] : Remove
console.log(start); // ["march", "august"]
console.log(start.splice(0,0,'june','july'));
console.log(start) // ["june", "july", "march", "august"]
