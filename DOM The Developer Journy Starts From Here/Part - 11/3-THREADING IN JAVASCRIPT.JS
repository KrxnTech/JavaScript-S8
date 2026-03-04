// JAVASCRIPT IS SINGLE THREADED LANG 🔥
// LIKE A CODE IS WRITTEN IN THE JS THEN ONE BY ONE PART OF THAT CODE IS GOING TO EXECUTE 


// 🔥 SYNCHROUS NATURE OF JS
let a = 25
console.log(a) // 25 --- <1
let b = 10
console.log(b) // 10 --- <2
console.log(a+b)  // 35 --- <3



// BROWSER C++ MULTI THREADING WORKING : ASYNCHROUS NATURE OF JS
// YE WALA CODE BROWESER SAMBHA LEGA 
setTimeout( () => {
    console.log("YOO I AM ARIIVED !")
}, 2000)
// BOTHH WILL COME AT SAME TIME
setTimeout( () => {
    console.log("HELLO WORLD !")
}, 2000)



// JAVASCRIPT SINGLE THREADING WORKING
console.log("HELLO I WILL COME FIRST")
// IT WILL RUN WITHIN THE TIME RANGE 


// NOTES

// JavaScript ek single-threaded language hai. Iska matlab:
// 🧵 Sirf ek thread hota hai – aur wo sequentially code execute karta hai, ek time pe ek hi kaam karta hai