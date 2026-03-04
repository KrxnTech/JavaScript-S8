// async function getFacts() {
//     try {
//         const result = await axios.get("https://catfact.ninja/fact") // CALL API
//         return result.data.fact // WE NOT NEED TO PARSE THIS JUST LIKE IN FECTH
//         // DATA ALREDY IN READING FORM 
//     } catch (e) {
//         console.log("ERROR")
//     }
// }   


// let button = document.querySelector("button")
// button.addEventListener("click", async function(){
//     let fact = await getFacts()
//     let p = document.querySelector("p")
//     p.innerText = fact
// })


async function getimage() {
    try {
        const result = await axios.get("https://dog.ceo/api/breeds/image/random")
        return result.data.message // url of image
        // console.log(result.data.message)
    }
    catch (e) {
        console.log("ERROR")
    }
}

let button = document.querySelector("button")
button.addEventListener("click", async function(){
    let image = await getimage() // IMG URL
    let image_tag = document.querySelector("img")
    // image_tag.src = image
    image_tag.setAttribute("src",image) // 😭
    console.log(image_tag.src)
    let body = document.querySelector("body")
    body.append(image_tag)
})