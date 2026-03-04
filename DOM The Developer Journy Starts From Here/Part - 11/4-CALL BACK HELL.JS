let h1 = document.querySelector("h1")


// WITH SOME DELAY
setTimeout(()=>{
    h1.style.color = "red"
},1000)

setTimeout(()=>{
    h1.style.color = "orange"
},2000)

setTimeout(()=>{
    h1.style.color = "green"
},3000)



// Jab hum asynchronous code me ek callback ke andar dusra callback daalte hain, phir uske andar aur, 
// phir uske andar aur… to code bahut nested aur confusing ho jaata hai.

setTimeout(() => {
    console.log("User logged in");
    setTimeout(() => {
        console.log("Get user data");
        setTimeout(() => {
            console.log("Process data");
            setTimeout(() => {
                console.log("Display on screen");
            }, 1000)
        }, 1000)
    }, 1000)
}, 1000)


// Is problem ko hi hum bolte hain:
// 🧨 Callback Hell



// CODE EXAMPLE OF CALLBACK HELL !

h1 = document.querySelector("h1") // h1 = "APNA COLLEGE"
function changeColor(color , delay , nextColorChange) {
    setTimeout( ()=> {
        h1.style.color = color
        // After one second this is going to Call ! 
        nextColorChange()
    } , delay)
}

changeColor("red" , 1000 , ()=> {
    // Agle kaam ko tabhi chalu karo jab pehla complete ho jaaye
    // Pehle laal light jalana, jab wo ho jaaye, tab orange light jalana
    changeColor("orange" , 1000 , ()=> {
        changeColor("green" , 1000 , ()=> {
            changeColor("yellow" , 1000 , ()=> {
                changeColor("pink" , 1000)
            })
        })
    })
})

// CALL BACK NESTING 🙅 -> CALL BACK HELL

// solution : PROMISES / (ASYNC | AWAIT) KEYWORD 