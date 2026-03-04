// createa a function that return the coocatenation of all string in an array : 
function Concat(array) {
    if (array.length !== 0) {
        let sum = array[0] // Hello
        for (let i = 1; i < array.length; i++) {
            sum = sum + ' ' + array[i]
        }
        return sum
    } else {
         return 'Array is Empty No String Find !'
    }
}
// console.log(Concat(['Hello', 'My', 'Name', 'Krishna', 'Sharma'])) // call
console.log(Concat([]))