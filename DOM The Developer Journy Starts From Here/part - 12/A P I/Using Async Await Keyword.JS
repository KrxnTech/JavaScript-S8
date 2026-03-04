let url = "https://catfact.ninja/fact" // API URL
async function getFacts() {
    try {
        let res1 = await fetch(url) // REQ API
        let data1 = await res1.json()
        console.log(data1.fact)

        let res2 = await fetch(url) // REQ API
        let data2 = await res2.json()
        console.log(data2.fact)
    }
    catch(e) {
        console.log("ERROR : ",e)
    }

    console.log("BYE")
}

getFacts()

// Header in API ❓
// Headers are extra information sent along with your API request
// They supply additional information in both req and resp
// we send additional info in header during  req 
// and api also send additional info in header during resp to us
// https://icanhazdadjoke.com/slack 😭

// Go on the website / use the DadJokeAPI / header ( value and key ) // Accepts and application.JSON or text/plain 
// GET : Responce 