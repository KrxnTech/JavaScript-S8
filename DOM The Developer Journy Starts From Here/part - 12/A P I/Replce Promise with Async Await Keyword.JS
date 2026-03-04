let h1 = document.createElement("h1")
h1.innerText = "APNA COLLEGE"
let body = document.querySelector("body")
body.prepend(h1)
function changecolor(color, delay) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Reject Video 🖐️
            let num = Math.floor(Math.random() * 5) + 1
            if (num > 4) {
                reject("PROMISE REJECT") // On each color change the number is going to gen
                // if reject execute further code not going to work 😭 : TO prevent this We use Reject Handling 🔰
            }
            h1.style.color = color
            resolve() // Call function Again for next Color Change
            console.log(`${color} Apply to h1`)
        }, delay)
    })
}

async function demo() {
    // Rejection Handling ❓❓❓
    try {
        await changecolor("red", 1000)
        await changecolor("blue", 1000)
        await changecolor("green", 1000)
        
        await changecolor("orange", 1000)
    }
    catch (err) {
        console.log("ERROR OCCURED", err)
    }

    // The code after await is also going to execute when all the call's are done 
    let a = 5;
    console.log(a)

    console.log("new number = ", a + 3)
}