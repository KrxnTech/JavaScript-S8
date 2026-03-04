let btn = document.querySelector('button')
let ul = document.querySelector('ul')
let inp = document.querySelector('input')

btn.addEventListener('click', function () {
    let li = document.createElement('li') // CREATE LI
    li.innerText = inp.value

    let dbtn = document.createElement('button')
    dbtn.innerText = "Delete"
    dbtn.classList.add("delete")

    li.appendChild(dbtn)
    ul.appendChid(li)
    inp.value = "" // INTIALLISE FROM NONE
})


let dbtns = document.querySelectorAll('.delete')
for (dbtn of dbtns) {
    dbtn.addEventListener('click', function () {
        let par = this.parentElement;
        console.log(par)
        par.remove()
    })
}

