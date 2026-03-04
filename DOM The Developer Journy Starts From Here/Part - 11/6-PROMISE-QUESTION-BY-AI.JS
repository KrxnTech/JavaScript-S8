function changebgColor(color , delay) {
    return new Promise((resolve , reject)=>{
        setTimeout(()=> {
            document.body.style.backgroundColor = color;
            resolve()
        } , delay)
    })
}

//Fir se ek naya Promise banega → timer chalega → resolve hoga

changebgColor("red",1000) // DATA-1
.then(()=>{
    return changebgColor("blue",1000)
})
.then(()=>{
    return changebgColor("green" , 1000)
})
.then(()=>{
    return changebgColor("yellow" , 1000)
})
.then(()=>{
    return changebgColor("purple" , 1000)
})
.catch(()=>{
    console.log("ERROR OCCURED")
})




function doStep(task, delay) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log(task);
      resolve();
      // ⚠️ Agar yaha reject() likha hota, to Promise rejected ho jaata
    }, delay);
  });
}

doStep("👨‍🍳 Order placed", 1000)
  .then(() => doStep("🧑‍🍳 Cooking started", 1000))
  .then(() => doStep("📦 Packing food", 1000))
  .then(() => doStep("🛵 Out for delivery", 1000))
  .then(() => doStep("🏠 Delivered!", 1000))
  .catch(() => console.log("⚠️ Kahi error aagayi!"));




// 🧠 Internally Kya Hota Hai:

// Function Call: changebgColor("red", 1000) call hota hai.

// Promise Created: new Promise((resolve, reject) => { ... }) run hota hai.

// setTimeout Starts: Ek timer lagta hai 1000ms ka.

// Meanwhile: JavaScript engine aage ke code pe chala jaata hai (non-blocking).

// After 1000ms: setTimeout ka callback fire hota hai:

// document.body.style.backgroundColor = "red" → 🟥 background ho jaata hai.

// resolve() call hota hai.


// 🧪 Ab JavaScript Kya Karta Hai:
// Jaise hi resolve() call hota hai, JavaScript ke microtask queue me usse connected .then() ka callback chala jaata hai.

// Wo .then() ka callback kehta hai:


// SHORT 

// New Promise

// setTimeout again

// 1 second baad blue color apply hota hai

// resolve() call hota hai

// Next .then() chalu hota hai → green

// Repeat again..