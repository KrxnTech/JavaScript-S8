// Question 1
const AvgCalculater = (array) => {
    let avg = 0
    for (let i=0 ; i<array.length ; i++) {
        avg = avg + array[i]
    }
    return avg / array.length
}
console.log(AvgCalculater([1,2,3,4,5]))


// Question 2
const Even = (n) => {
    if (n%2==0) {
        return 'Even'
    } else {
        console.log('Odd')
    }
}
console.log(Even(2))

// Question 3 : Last video Concept
// const object = {
//     message : 'Hello World!',
//     logMessage() {
//         console.log(this.message)
//     }
// };
// setTimeout(object.logMessage,1000)


// Question 4 
let length = 4;
function callback() {
    console.log(this.length); // 4
}
const object = {
    length : 5,
    method(callback) {
        callback();
    },
};

object.method(callback , 1 , 2);