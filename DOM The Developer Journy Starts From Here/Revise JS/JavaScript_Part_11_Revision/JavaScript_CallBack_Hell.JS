// let h1 = document.querySelector("h1") // Select h1 
// // Time Delay for Color Change 
// setTimeout(() => {
//     h1.style.color = "red"
//     console.log("COLOR CHANGE TO RED")
// }, 1000)

// setTimeout(() => {
//     h1.style.color = "orange"
//     console.log("COLOR CHANGE TO ORANGE")
// }, 2000)

// setTimeout(() => {
//     h1.style.color = "green"
//     console.log("COLOR CHANGE TO GREEN")
// }, 3000)


// for making this more complicate we created Callback hell 
// setTimeout(() => {
//     console.log("User Logged in")
//     setTimeout(() => {
//         console.log("Get user Data")
//         setTimeout(() => {
//             console.log("Process Data...")
//             setTimeout(() => {
//                 console.log("Display Data on Screen")
//             }, 1000)
//         }, 1000)
//     }, 1000)
// }, 1000)


let h1 = document.querySelector("h1")
function CC(color, delay, NCC) {
    setTimeout(() => {
        h1.style.color = color
        console.log("COLOR CHANGE TO ",color)
        NCC()
    }, delay)
}

// “Red lagao → fir orange lagao → fir green lagao → fir yellow → fir pink.”
// So each CC() ka third argument is a function that calls the next CC()
// Yes — you are passing a callback function (NCC) into CC(), and inside that callback, you are calling another CC()
// ✅ "Hum CC() ko baar-baar call kar rahe hain, lekin har baar usko NCC ke andar pass karke kar rahe hain

CC("red",1000,()=>{
    CC("orange",1000,()=>{
        CC("green",1000,()=>{
            CC("yellow",1000,()=>{
                CC("pink",1000,()=>{})
            })
        })
    })
})

CC("red", 1000, () => {
  // ye function NCC hai
  CC("orange", 1000);
});
