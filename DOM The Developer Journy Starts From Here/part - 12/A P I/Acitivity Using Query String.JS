// Access 
let url = "http://universities.hipolabs.com/search?name="
let button = document.querySelector("button")
let p = document.querySelector("p")



// button 
button.addEventListener("click", async () => {
    let country = document.querySelector("input").value // abc 
    console.log(country) // data of input
    let name = await getCollege(country) // call and return value
    showname(name)
})

// Show name one by one
function showname(name) {
    let list = document.querySelector("#list") // ul
    list.innerText = ""
    for (col of name) {
        // console.log(col.name) // print on console college name 
        let li = document.createElement("li") // li
        li.innerText = col.name
        list.appendChild(li)
    }
}


// function for api 
async function getCollege(country) {
    try {

        let res = await axios.get(url + country)
        return res.data
    } catch (err) {
        console.log("Error : ", err)
        return []
    }
}

