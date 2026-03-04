const Student = {
    name : 'Krishna',
    age : 30,
    div : 'A',
    // score
    math : 90,
    chem : 80,
    phy : 40,
    // how this keyword Works ? 
    getAvg() {
        return (this.math + this.chem + this.phy) / 3
    }
}
// console.log(Student)
try {
    console.log(Student.gteAvg()) // Error is Created
}
catch {
    console.log("Erro Occured")
}

// Misc Topic like 

const Cube = (a,b) => {
    return Math.pow(a,b)
}
console.log(Cube(2,2))


const Sqr = (x,y) => {
    return Math.pow(x,x+1)
}
console.log(Sqr(2,2))


const Smart = (a) => {
    return Math.abs(a)
}
console.log(Smart(-2))


// 1: Arrow function / implicit Return 
// implicit Return : No use of Return | Use () Not {}

const Square = (a,b) => (
    Math.pow(a,b)
)
console.log(Square(2,4))



// console.log('Hi There')
// setTimeout(() => {
//     console.log('Apna College')
// }, 4000);
// console.log('Just Coming')

let id = setInterval(() => {
    console.log('ApnaCollege')
}, 2000);


// Stop the interval
setTimeout(() => {
    clearInterval(id)
    console.log('Interval Stoppe')
}, 4000);