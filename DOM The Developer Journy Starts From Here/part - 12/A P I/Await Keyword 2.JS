function getNum() {
    // Return a promises
    return new Promise((resolve, reject) => {
        /// Make is asynchornus
        setTimeout(() => {
            let num = Math.floor(Math.random() * 10) + 1 // Return a random number
            console.log(num)
            resolve() // Resolve call
        }, 1000)
    })
}

async function demo() {
    // return random number every time 
    await getNum() // resolve done ✔️ | resolve pending 
    await getNum() // execute ok | execute stop
    await getNum()
    // 1 sec baad 3 function ek sath call hue and value mile : ISSUE POINT ✔️

}

// What is gone do ! 
// Jab tak getnum() first time execute hoke resolve nahi hoga tab tak baki call's nahi push hongi 
