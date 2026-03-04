// WRITE EVENT JS FOR COLOR CHANGE 💥
let btn = document.querySelector('button')

btn.addEventListener('click', function() {
    let h1 = document.querySelector('h1') // ACCESS
    let RandomColor = ColorChange() 
    h1.innerText = RandomColor


    let Color_box = document.querySelector('div')
    Color_box.style.backgroundColor = ColorChange()
})


// FUNCTION WHICH CREATE RANDOM COLOR
function ColorChange() {

    let Red = Math.floor(Math.random() * 255) // 0 TO 255
    let Blue = Math.floor(Math.random() * 255) // 0 TO 255
    let Green = Math.floor(Math.random() * 255) // 0 TO 255

    let color = `rgb(${Red} , ${Blue} , ${Green})`
    return color // COLOR VALUE RETURN
}