// FAKE DATABASE VISUALIZATION CODE 
function savetoDb(data , success , failure) {
    // DATA BASE DEPEND ON INTERENET SPEED
    // GENERATE RANDOM NETWORK SPEED VALUE 
    let internetSpedd = Math.floor(Math.random()*10) + 1
    if(internetSpedd > 4) {
        success() // Call Back || Function as Argument
    } else {
        failure()
    }

}

// IF DATA-1 IS NOT SAVE FURTHER DATA WILL NOT ABLE TO SAVE ALSO 

savetoDb("IMAGES" , ()=> {
    // TRYING TO STORE IMG FORM | Single Threading 
    console.log("DATA-1 SAVE : Success Function Call")
    // TRYING TO STORE VIDEO FORM 
    savetoDb("VIDEO" , ()=> {
        console.log("DATA-2 SAVE : Success Function Call")
        savetoDb("MUSIC" , ()=> {
            // TRYING TO STORE MUSIC FORM 
            console.log("DATA-3 SAVE : Success Function Call")
        } , ()=> {
            console.log("DATA-3 NOT SAVE : Failure Function Call")
        })
    } , ()=> {
        console.log("DATA-2 NOT SAVE : Failure Function Call")
    })
} , ()=> {
    console.log("DATA-1 NOT SAVE : Failure Function Call")
})



// WANT TO PREVENT THIS ? USE ( PROMISES ) 💥❣️🔥
// PROMISES IS OBJECT
// WHICH CONTAIN TWO TYPE OF ITEM 1 : RESOLVE(SUCCESS) & 2 : REJECT(FAILURE)
// IT HAVE TWO STATE ONE IS ( FULLFILL - resolve ) MEANS WORK DONE AND ANOTHER IS ( REJECTED ) MEANS WORK IS FAIL NOT DONE
// ONE MORE STATE CALLED (PENDING)


// FUNCTION WHICH WILL RETURN PROMMISES
function savetoDb(data) {
    // RETURN
    return new Promise((resolve , reject)=>{
        let internetSpedd = Math.floor(Math.random()*10) + 1 // GENERATE RANDOM SPEED NUMBER
        if(internetSpedd > 4) {
            resolve("DATA SAVE : SUCCESS") // success
        } else {
            reject("DATA NOT SAVE : FAILURE") // failure
        }
    })
}

// savetoDb("DATA-1")


// PROMISE IS OBJECT SO IT HAVE TWO METHOD 
// 1 : .then() - fulfilled or resolve 
// 2 : .catch() - reject

let request = savetoDb("DATA")
request
    .then(()=>{
        console.log("DATA SAVE")
        console.log(request)
    })
    .catch(()=>{
        console.log("DATA NOT SAVE")
        console.log(request)
    })


