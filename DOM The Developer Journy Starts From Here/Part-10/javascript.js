let div = document.querySelector('div')
let ul = document.querySelector('ul')
let lis = document.querySelectorAll('li')


div.addEventListener('click', function () {
    let h1 = document.createElement('h1')
    h1.innerText = "DIV WAS CLICKED"
    let body = document.querySelector('body')
    body.append(h1)
})
ul.addEventListener('click', function (event) {
    event.stopPropagation() // STOP THE BUBLLING
    let h1 = document.createElement('h1')
    h1.innerText = "UL WAS CLICKED"
    let body = document.querySelector('body')
    body.append(h1)
})
for (li of lis) {
    li.addEventListener('click', function (event) {
        event.stopPropagation() // STOP THE BUBLLING
        let h1 = document.createElement('h1')
        h1.innerText = "LI WAS CLICKED"
        let body = document.querySelector('body')
        body.append(h1)
    })
}

// CHILD - CLICK : PARENT / GRANDPARENT WILL ALSO TRIGGER
// LI CLICKED : UL AND DIV TRIGGER
// UL CLICKED : DIV TRIGGER