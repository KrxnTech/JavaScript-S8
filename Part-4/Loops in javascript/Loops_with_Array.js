// How to acess the Element of array using loops ?
let fruit = ['Mango' , 'Apple',  'Orange' , 'Cherry' , 'Banana'];
for (let i=0; i<fruit.length; i++) {
    console.log(fruit[i]);
}

// Reverse
let fruits = ['Mango' , 'Apple',  'Orange' , 'Cherry' , 'Banana'];
for (let i=4; i>=0; i--) {
    console.log('At index' ,i ,':' ,fruits[i]);
}


let fruity = ['Mango' , 'Apple',  'Orange' , 'Cherry' , 'Banana'];
// Method : Element Insertion
fruity.push("Pineapple");
for (let i=0; i<fruity.length; i++) {
    console.log('At index' ,i ,':' ,fruity[i]);
}