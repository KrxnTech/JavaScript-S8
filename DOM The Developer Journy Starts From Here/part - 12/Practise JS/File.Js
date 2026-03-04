let url = "http://universities.hipolabs.com/search?name="
let button = document.querySelector("button")


button.addEventListener("click", async function(){
    let input_text = document.querySelector("input").value
    console.log(input_text)
    let college_detail = await getCollege(input_text)
    // console.log(college_detail)
    show_college_name(college_detail)
})

function show_college_name(college_detail) {
    let ul = document.querySelector("ul")
    // reset
    ul.innerText = ""
    for(x of college_detail) {
        let li = document.createElement("li")
        li.innerText = x.name 
        ul.appendChild(li)
    }
}


async function getCollege(input_text) {
    try {
        let res = await axios.get(url + input_text)
        return (res.data)
    } catch {
        console.log("error")
    }
}

