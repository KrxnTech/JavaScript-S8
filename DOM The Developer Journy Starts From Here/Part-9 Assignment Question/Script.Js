// let Box = document.querySelector('.Box')
// Box.addEventListener('mouseout', function () {
//     Box.style.backgroundColor = "blue"
//     console.log('POINTER REMOVE FROM BOX')
// }) // WHEN WE REMOVE CURSOR FROM ANY OBJ JS


// let inp = document.querySelector('input')
// inp.addEventListener('keypress' , function() {
//     inp.style.backgroundColor = "red"
//     inp.style.color = "white"
// })

// It does not detect special keys like Shift, Ctrl, Arrow keys, Backspace, etc.
// It only detects printable characters (like a, 1, !, etc.).

// let inp = document.querySelector('input')
// inp.addEventListener('keydown', function (event) {
//     event.preventDefault
//     inp.style.backgroundColor = "red"
//     inp.style.color = "white" // when key press Trigger
// })
// inp.addEventListener('keyup', function (event) {
//     event.preventDefault
//     inp.style.backgroundColor = "green"
//     inp.style.color = "yellow" // when key release Trigger
// })


// let box = document.getElementById('div_1')
// box.addEventListener('scroll' , function() {
//     console.log('Scrolling !')
// })



// Load Event
// window.addEventListener('load', function () {
//     console.log('PAGE IS LOADED FULLY')
// })

// window is a global object, already available in JavaScrip
// You don’t need to select it using DOM selectors like querySelector() 
// because it’s not an HTML element — it’s an environment or container around your web page



// Q2

// let btn = document.querySelector('button')
// btn.addEventListener('click' , function() {
//     btn.style.backgroundColor = "green"
//     btn.style.color = "white"
// })


// Q3
let inp = document.querySelector('input')
inp.addEventListener('input' , function(){
    let h2 = document.querySelector('h2')
    h2.innerText = inp.value
    console.log(inp.value)
})