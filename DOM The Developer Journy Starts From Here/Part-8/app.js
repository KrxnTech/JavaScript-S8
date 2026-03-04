// Selecting Element From Html in JS ⭐

// 1 : getElementByid - Like ham Html ke element ko unke id se selecte karke change kar skte hai
// getElementByid | Document jo Object | hai uska ek --- Method --- hai 🔥 

// document.getElementById("mainImg") // return the img 
// document.getElementById(mainImg) // null Why ? Js will treate him as variable 
// image ka object return karega naki img tag or element 



// get element by class name
// document.getElementsByClassName()


let small_images = document.getElementsByClassName()
for(let i=0 ; i<small_images.length ; i++) {
    console.dir(small_images[i])
}