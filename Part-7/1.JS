// This keyword in Javascript 🔥🔥



// object
const Student = {
    name: 'Krishna',
    age: 23,
    math: 50,
    science: 70,
    chem: 90,
    // Method in object
    getAvg() {
        let avg = (this.math + this.science + this.chem) / 3
        console.log(avg)
        console.log(`${this.name} Got Avg Marks ${avg}`)
    }
    // Cant access the Above mentioned Parameter's
    // but after using 'this' 🔥 keyword the function will able to Acess the value 
}

// console.log(Student.name)
Student.getAvg()










function getAvg() {
    console.log(this) // When we use like this Windows object get open 
    // In this : Window object values are store ! 👽
} // output - Window object