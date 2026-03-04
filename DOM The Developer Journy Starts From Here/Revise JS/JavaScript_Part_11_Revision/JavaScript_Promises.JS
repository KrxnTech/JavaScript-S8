// // FAKE DATABASE VISUALIZATION CODE 
// function savetoDB(data, success, failure) {
//     // GENERATE RANDOM NETWORK SPEED VALUE
//     let internetSpeed = Math.floor(Math.random() * 10) + 1
//     if (internetSpeed > 4) {
//         success() // THIS FUNCTION WRITE WORKING simulated success
//     } else {
//         failure() // THIS FUNCTION WRITE FAILING simulated failure
//     }
// }

// savetoDB("IMAGE", () => {
//     console.log("DATA-1 SAVE");

//     savetoDB("VIDEO", () => {
//         console.log("DATA-2 SAVE");

//         savetoDB("MUSIC", () => {
//             console.log("DATA-3 SAVE");

//         }, () => {
//             console.log("DATA-3 FAIL TO SAVE");
//         });

//     }, () => {
//         console.log("DATA-2 FAIL TO SAVE");
//     });

// }, () => {
//     console.log("DATA-1 FAIL TO SAVE");
// });


// DEBUGE .....
// Start → Try to save IMAGE
//      → If IMAGE saved:
//          → Try to save VIDEO
//              → If VIDEO saved:
//                  → Try to save MUSIC

// Any failure along the way breaks the chain.


// savetoDB("IMAGE",()=>{console.log("DATA-1 SAVE")},()=>{console.log("DATA-1 NOT SAVE")})



// TO PREVENT THIS WE USE PROMISES IN THIS CODE USING THEN AND CATCH 🥳
// PROMISES IS OBJECT
// WHICH CONTAIN TWO TYPE OF ITEM 1 : RESOLVE(SUCCESS) & 2 : REJECT(FAILURE)
// MORE UNDERSTANDING ....
// IT HAVE TWO STATE ONE IS ( FULLFILL - resolve ) MEANS WORK DONE AND ANOTHER IS ( REJECTED ) MEANS WORK IS FAIL NOT DONE
// ONE MORE STATE CALLED (PENDING)

// function savetoDB(data) {
//     return new Promise((resolve, reject) => {
//         let internetSpeed = Math.floor(Math.random() * 10) + 1
//         if (internetSpeed > 4) {
//             resolve()
//         } else {
//             reject()
//         }
//     })
// }
// savetoDB("IMAGE DATA")
//     .then(() => {
//         console.log("IMAGE DATA SAVE")
//         savetoDB("VIDEO DATA")
//             .then(() => {
//                 console.log("VIDEO DATA SAVE")
//             })
//             .catch(() => {
//                 console.log("VIEO DATA NOT SAVE")
//             })
//     })
//     .catch(() => {
//         console.log("IMAGE DATA NOT SAVE")
//     })


function uploadImage(data) {
    return new Promise((resolve, reject) => {
        let internetSpeed = Math.floor(Math.random() * 10) + 1;
        if (internetSpeed > 4) {
            resolve(`Image ${data} uploaded successfully`);
        } else {
            reject(`Image ${data} failed to upload`);
        }
    })
}

// uploadImage("IMAGE OF DOG")
//     .then(() => {
//         console.log("DATA 1 SAVE")
//         uploadImage("IMAEG OF CAT")
//             .then(() => {
//                 console.log("DATA 2 SAVE")
//             })
//             .catch(() => {
//                 console.log("DATA 2 FAIL TO SAVE")
//             })
//     })
//     .catch(() => {
//         console.log("DATA 1 FAIL TO SAVE")
//     })

uploadImage("IMAGE OF DOG") // FIRST CALL
.then(()=>{ // THEN FOR 1ST EVER CALL
    console.log("DATA 1 SAVE(IMAGE) 🥳")
    return uploadImage("VIDEO OF DOG") // CALL AGAIN
})
// THEN FOR 2ND CALL
.then(()=>{
    console.log("DATA 2 SAVE(VIDEO) 🥳")
    return uploadImage("SOUND OF DOG")
})
.then(()=>{
    console.log("DATA 3 SAVE(SOUND) 🥳")
})
.catch(()=>{
    console.log("ERROR OUCCURED BRO 🤔")
})