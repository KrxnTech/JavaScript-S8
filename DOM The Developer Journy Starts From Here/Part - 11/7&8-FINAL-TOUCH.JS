let h1 = document.querySelector("h1") // Access
function WillColorChange(color , delay) {
    // new promise created each time
    return new Promise((resolve , reject)=>{
        setTimeout(() => {
            h1.style.color = color
            resolve() // fulfilled call next turn
        }, delay);
    })
}


WillColorChange("red",1000)
.then(()=>{
    // after jump resolve()
    console.log("RED APPLY")
    return WillColorChange("blue",1000)
})
.then(()=>{
    // process repeate
    console.log("BLUE APPLY")
    return WillColorChange("orange" , 1000)
})
.then(()=>{
    console.log("GREEN APPLY")
    return WillColorChange("green" , 1000)
})
.catch(()=>{
    console.log("GREEN APPLY")
    console.log("Error Occured !")
})