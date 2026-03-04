let btn = document.querySelector('button')
btn.onclick = SayHello 
btn.onmouseenter = SayGood 
function SayHello() {
    console.log('HELLO WORLD !')
}

function SayGood() {
    alert('HELLO ARE YOU GOOD ?')
}




let BUTTONS = document.querySelectorAll('button') // ACCESS OF ALL BUTTON

for (btn of BUTTONS) {
    // EACH ELEMENT WILL EXPERIENCE THE EVENT ONE BY ONE ❣️
    btn.onclick = SayHello;
    btn.onmouseenter = CursorPointer;
}

function SayHello() {
    console.log('HELLO 🦴');
}

function CursorPointer() {
    console.log('YOU HOVER A BUTTON ⭐')
}



let btns = document.querySelectorAll('button')
for (btn of btns) {
    // EVENT LISTERN 🔥
    btn.addEventListener("click", SayHello)
    btn.addEventListener("onmouseenter", SayName)
    btn.addEventListener("dblclick", DoubleClick)
}
function SayHello() {
    console.log('HELLO 👉')
}
function SayName() {
    console.log('BUTTON 🦴')
}
function DoubleClick() {
    console.log('DOUBLE CLICK 🔥')
}


// let btn = document.querySelector('button')
// btn.addEventListener('click' , SayName)
// btn.addEventListener('dblclick' , SayGood)
// function SayName() {
//     console.log('HELLO')
// }
// function SayGood() {
//     alert('GOOD YOU HAVE CLICKED THE BUTTON')
// }



// APPLY EVENT ON OTHER ELEMENT ALSO

let BOX = document.querySelector('.Box')

BOX.addEventListener('click' , PRINT_SOMETHING_1)
BOX.addEventListener('dblclick' , PRINT_SOMETHING_2)

function PRINT_SOMETHING_1() {
    alert('YOU CLICK ON THE BOX DIV !')
}

function PRINT_SOMETHING_2() {
    console.log('YOU CLICK ON THE BOX DIV !')
}
