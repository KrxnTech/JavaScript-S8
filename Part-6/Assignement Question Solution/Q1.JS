function Smart(Array) {
    // logic 
    let number = 8;
    for(let i=0 ; i<Array.length ; i++) {
        if (Array[i] > number) {
            return Array[i]
        } // else loop Work 
    }
}
console.log(Smart([1,2,3,4,5,6,7,8,9])) // Call