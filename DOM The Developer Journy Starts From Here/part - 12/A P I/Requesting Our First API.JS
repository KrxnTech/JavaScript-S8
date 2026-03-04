// fetch("URL") // Send GET Request
//     .then(response => response.json()) // Convert JSON string to JS object
//     .then(data => console.log(data)) // Use the Data
//     .catch(error => console.log(error)) // Handle Error

// // You’ll use the fetch API in JavaScript. This works in any browser.
// // fetch() is a built-in JavaScript function used to make API requests

// // it returns a Promise (which is why we use .then() or async/await)
// // Mostly used to GET or POST data
// // It's a modern replacement for older methods like XMLHttpRequest



// async function getData() {
//   try {
//     const response = await fetch("https://catfact.ninja/fact"); // Send request
//     const data = await response.json(); // Wait for JSON data
//     console.log(data); // Use it
//   } catch (error) {
//     console.error("Error:", error); // Handle errors
//   }
// }

// // getData(); // Call the function







let url = "https://catfact.ninja/fact"
fetch(url)
    .then((res)=>{
        return res.json() // PARSE (JSON TO JS OBJECT)
    })
    .then((data1)=>{
        // console.log(data1)
        console.log("Fact - 1: ",data1.fact) // FACT FROM JSON OBJECT
        // console.log(typeof(data1)) // OBJECT

        // AGAIN REQ ON SAME URL (RETURN PROMISE)
        return fetch(url)
    })
    .then((res)=>{
        return res.json() // PARSE (JSON TO JS OBJECT)
    })
    .then((data2)=>{
        console.log("Fact - 2: ",data2.fact)
    })
    .catch((err)=>{
        console.log(err)
    })

// API CALL IS ASYNCHRONOS 
console.log("I WILL NOT LATE BROOO")