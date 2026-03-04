// IMPROVED VERSION 
function savetoDb(data) {
    // RETURN
    return new Promise((resolve, reject) => {
        let internetSpedd = Math.floor(Math.random() * 10) + 1 // GENERATE RANDOM SPEED NUMBER
        if (internetSpedd > 4) {
            resolve("DATA SAVE : SUCCESS") // success
        } else {
            reject("DATA NOT SAVE : FAILURE") // failure
        }
    })
}

// savetoDb("DATA-1")


// PPOMISE IS OBJECT SO IT HAVE TWO METHOD 
// 1 : .then() - fulfilled or resolve 
// 2 : .catch() - reject

savetoDb("IMAGES")
    .then(() => {
        console.log("DATA-1 SAVE")
        // WITH DIFF INTERNET SPEED 
        return savetoDb("VIDEO") // PREVIOUS FUNCTION CALL AGAIN FOR ANOTHER DATA INSERTION 
    })
    .then(() => {
        console.log("DATA-2 SAVE")
        return savetoDb("MUSIC")  // PREVIOUS FUNCTION CALL AGAIN FOR ANOTHER DATA INSERTION 
    })
    .then(()=> {
        console.log("DATA-3 SAVE")
    })
    .catch(() => {
        console.log("PROMISE WAS REJECTED")
    })



