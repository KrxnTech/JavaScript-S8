// Nested array with loops Syntax !
let heroes = [["ironman" , "spiderman" , "thor"] , ["superman" , "wonder woman" , "flash"]];
for (let i=0 ; i<heroes.length ; i++) {
    console.log(`List - ${i}`)
    for (let j=0 ; j<heroes[i].length ; j++) {
        // used to print the element of inner one array
        console.log(heroes[i][j])
    }
}



let number_1 = [1,2,3,4,5]
let number_2 = [6,7,8,9,10]
let final_array = [number_1 , number_2];
for (let i=0 ; i<final_array.length ; i++) {
    console.log('at index in parent array 🤦' , i) // print the array

    // this loop is used to print the element
    for (let j=0 ; j<final_array[i].length ; j++) {
        console.log(` element of child array 😭 at index ${j} -> ${final_array[i][j]}`)
    }
}


let student = [ ['aman', 90] , ['atul', 80] , ['ajay' , 10] ]
for (let i=0 ; i<student.length ; i++) {
    console.log(`informatio of student number ${i+1}`)
    for (let j=0 ; j<student[i].length ; j++) {
        console.log(student[i][j])
    }
}