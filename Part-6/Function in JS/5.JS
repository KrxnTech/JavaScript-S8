// Block Scope : variable use inside the {} are not accessble outside 

{
    // let x=10 : not accessable
    // const x=10 : not accessable
    var x = 10 // Accessable : But it is not a Good Practise ! 🥲
}
console.log(x) // x is not defined


for(let i=0 ; i<5 ; i++) {
    console.log(i) // use inside the block
}
// not use outside of for loops block
console.log(i)


// Example
let age = 10
if (age > 18) {
    let string = 'Adult'
    console.log(string) // print 😊
}
console.log(string) // string is not defined 🥲