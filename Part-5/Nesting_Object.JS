// Object ke Ander Object !



// Parent Obj - 1
const classInfo = {
    // Child Obj - 1
    aman: {
        grade: 'A+',
        city: 'Delhi',
    },
    // Child Obj - 2
    shradha: {
        grade: 'A+',
        city: 'Pune',
    },
    // Child Obj - 3
    Karan: {
        grade: 'O',
        city: 'Mumbai',
    }
};

console.log(classInfo) // print 3 Child obj
console.log(classInfo.aman) // print aman obj
console.log(classInfo.aman.grade) // A+


classInfo.aman.grade = 'B+'
console.log(classInfo) // B+