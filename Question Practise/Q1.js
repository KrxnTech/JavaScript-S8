// Find max number in Array 
let array = [10,2,3,4,5,9,8,7]
let max_number = array[1];
for (let i=1 ; i<array.length ; i++) {
    // Main Logic
    if(array[i] > max_number) {
        max_number = array[i]
    }
}
console.log(max_number) // Return max Number