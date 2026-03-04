/* =======================================
📘 FULL API NOTES + CHEAT SHEET (VS CODE)
==========================================

✅ 1. What is an API?
- API = Application Programming Interface
- Bridge between client (your JS code) and server (data).
- Used to GET or SEND data over the internet.

✅ 2. Types of APIs:
- Browser APIs → DOM, Geolocation, Canvas, Storage
- Web APIs (external) → OpenWeatherMap, GitHub, ChatGPT, Firebase

✅ 3. What type of data does API return?
- JSON (most common) → use .json() // Most Trending 🔰
- Text (quotes, raw HTML) → use .text()
- XML (old APIs) → manual parsing Like Html Tag used in this..
- Blob/File (images, pdfs) → use .blob()

✅ 4. JSON vs Object in JavaScript
- API returns JSON as a STRING (not a JS object)
- Example: '{ "name": "Krishna", "age": 20 }' ← This is a string
- Use res.json() to convert it into a JS object

fetch("https://api.example.com")
  .then(res => res.json())        // Converts JSON string to object
  .then(data => console.log(data.name));  // Now usable like normal object

✅ 5. Is JSON human-readable?
- ✅ Yes, if formatted properly
- Minified JSON looks hard to read, but can be formatted using:
    - Online JSON formatter
    - VS Code extensions like "Prettify JSON"

✅ 6. fetch() = Promise
- Use .then() / .catch()
- Or use async/await for clean code

✅ 7. Basic GET Request (with then)
fetch("https://jsonplaceholder.typicode.com/users")
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error("Error:", err));

✅ 8. GET with async/await
async function getData() {
  try {
    const res = await fetch("https://api.example.com/data");
    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.error("Error:", err);
  }
}

✅ 9. POST Request (sending data)
fetch("https://jsonplaceholder.typicode.com/posts", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    name: "Krishna",
    message: "Hello from JS"
  })
})
.then(res => res.json())
.then(data => console.log(data))
.catch(err => console.error("Error:", err));

✅ 10. POST with async/await
async function postData() {
  try {
    const res = await fetch("https://api.example.com/post", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name: "Krishna" })
    });
    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.error("Error:", err);
  }
}

✅ 11. HTTP Methods (CRUD)
- GET: Retrieve data
- POST: Create/send new data
- PUT: Replace existing data completely
- PATCH: Update partial data
- DELETE: Remove data

✅ 12. Response Status Codes
- 200 OK: Success
- 201 Created: Data added
- 400 Bad Request: You sent wrong data
- 401 Unauthorized: Missing API key
- 404 Not Found: Wrong API endpoint
- 500 Server Error: Server-side issue

✅ 13. What is an API Key?
- Unique string (like a password)
- Identifies your request to the server
- Usually required for real APIs like OpenWeather, ChatGPT, etc.
- Example:
  https://api.openweathermap.org/data/2.5/weather?q=London&appid=YOUR_API_KEY

✅ 14. What is a Paid API?
- Most APIs have:
  - ✅ Free tier (limited usage, like 100 requests/day)
  - 💰 Paid tier (more requests, faster speed, extra features)
- You must sign up to get your key and check pricing plans

✅ 15. Common Practice APIs:
1. https://jsonplaceholder.typicode.com          // Dummy Data
2. https://type.fit/api/quotes                   // Quotes
3. https://catfact.ninja/fact                    // Cat Facts
4. https://api.github.com/users/{username}       // GitHub Profile
5. https://openweathermap.org/api                // Weather (requires API key)

✅ 16. Smart Practice Projects:
1. Quote Generator (GET)
2. Submit Form App (POST)
3. GitHub User Search (GET + query param)
4. Weather App (GET + API key)
5. Image Downloader (Blob)

✅ 17. Golden Tips for API in JS:
- Always check if data is in JSON → use .json()
- Handle errors with .catch() or try/catch
- Use async/await for cleaner code
- Use headers + body for POST/PUT
- Learn status codes → 200, 404, 500
- Never share your private API key in frontend apps

==============================
🔥 MASTER API = GET + POST + .json() + async/await + headers + error handling
==============================
*/




// 🔥 JAVASCRIPT OBJECT vs JSON 🔥
// ----------------------------------------
// ✅ JavaScript Object:
// - Keys can be unquoted
// - Keys can be strings, numbers, symbols
// - Used inside actual JS code
// Example:
let jsObject = {
  name: "Krishna",      // key is not in quotes
  age: 20
};

// ✅ JSON (JavaScript Object Notation):
// - Keys MUST be in double quotes
// - Only data format, not executable code
// - Used in API responses, config files, etc.
// Example (Valid JSON):
// {
//   "name": "Krishna",
//   "age": 20
// }

// ❗ Major Difference:
// - JavaScript Object ➤ keys: no quotes needed
// - JSON ➤ keys: quotes required (always strings)

// 🔁 CONVERT JSON <--> JS Object:

// JSON string to JavaScript Object:
let jsonString = '{"name": "Krishna", "age": 20}';
let objFromJson = JSON.parse(jsonString);  // Now usable in JS

// JavaScript Object to JSON string:
let jsUser = { name: "Krishna", age: 20 };
let jsonFromObj = JSON.stringify(jsUser);  // Send this to APIs

// ✅ When API returns data, it's usually in JSON format.
// You need to use JSON.parse() to convert it to usable JS object

// 🧠 Always Remember:
// | Concept           | Keys in quotes? | Example                  |
// |-------------------|------------------|--------------------------|
// | JavaScript Object | ❌ Not required  | { name: "Krishna" }      |
// | JSON              | ✅ Required      | { "name": "Krishna" }    |



// Use JSon Validator
// Use Json .Org



/*
🧪 API Testing Notes:

1️⃣ Postman = Tool to test APIs without writing code.
   ✅ GUI based, beginner friendly
   ✅ Test GET, POST, PUT, DELETE easily
   ✅ Add headers, body, auth, and view response
   ❌ Can't write app logic or use in projects

2️⃣ VS Code (JS code) = Test & Use API inside your app
   ✅ Use fetch() or axios
   ✅ Handle data, show on UI, use in logic
   ❌ Requires coding knowledge

🧠 Best Practice:
🔹 First test API in Postman (check if it works)
🔹 Then use it in VS Code with JS for real app work
*/


// Using https://hoppscotch.io/
// hoppscotch is moder api texting tool instead of Using Postman we can use this ✔️

/*
🧪 API Testing = Checking:
1. Is the API working? (status 200 OK)
2. What data is returned? (JSON format)
3. Is the data correct and complete?
4. Does it handle inputs and errors properly?

Tools: Postman (no code), or fetch/axios in VS Code (with code)
*/


// AJAX = Asynchronous JavaScript And XML 🙂
// In api the sending request and taking responce from api to server is asynchronos prosess Which takes time
// Send Call or Taking responce from api is called ajax call
// pehle ke time pe apna data from api in the form of XML ata tha but today it is coming in JSON form
// Hamare paas kuch responce aa raha hai jiske sath apne deal kar rahe hai
// AJAX pehle se chalte aa raha hai ye AJAJ hona chaiye tha ! if we are doing AJAX call so wo json form me data hai
// Responce given by api from DataBase Serever 🤔



// Https Verbs ✔️✔️✔️✔️
// POST | GET | DELETE 

// Status Codes 👆
// 200 - OK : Api Checklist ✔️ 
// 404 - Not Found : Calling an API which does not Exist ❌
// 400 - Bad Request : 
// 500 -- Internet Server Error : 



// https://www.google.com/search?q=apple+macbook
// ?name=shradha&marks=95

// Additional information 
// https://api.potterdb.com/v1/movies
//      /v1/movies 
// it return movie in JSON formate 

// /v1/movies/:id
// /v1/movies/:num
// /v1/movies/:q
// /v1/movies/{{id}} -- > Variables hai jo valid id / value se replace hoga 
// /v1/movies/<id> -- > Variables 

// https://api.potterdb.com/v1/movies/harry-potter-and-the-philosopher-s-stone
// http://universities.hipolabs.com/search?name=Canada


// OR USE Http Header for sending the additional information during Responce or Request Api send header 

// HOw to pass Header 🤔 -- > I can Have Day Jokes 
// Accept
// application/json
// text/plain  || I have kleptomania, but when it gets bad, I take something for it.