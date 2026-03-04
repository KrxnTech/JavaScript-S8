let gameSeq = [];
let userSeq = [];
let started = false // NO GAME IS NOT START
let level = 0

// RANDOM BTN CHOOSING
let btns = ["orange", "red", "purple", "green"]

// STEP - 1 🤔
// PURE PAGE PE KOI BHI KEY PRESS HONE PE GAME START
document.addEventListener('keypress', function () {
    // console.log('GAME START')
    if (started == false) {
        console.log('GAME STARTED')
        started = true // GAME EK BAAR START HOGA

        // CALL LEVEL UP FUNCTION 
        levelUp()
    }
})

// STEP - 2 | BUTTON FLASH AND LEVEL UP

function btnFlash(btn) {
    btn.classList.add('flash')
    // TO REMOVE BG WHITE WITHIN 1 SECOND
    setTimeout(function () {
        btn.classList.remove('flash')
    }, 250)
}

// CHANGE H2 SHOW LEVEL 
let h2 = document.querySelector('h2')
function levelUp() {
    level++
    h2.innerText = `LEVEL - ${level}`

    // BUTTON FLASH | CHOOSIN RANDOM COLOR FROM ARRAY 
    let random_index = Math.floor(Math.random() * 3) /// 0 TO 3
    let randomColor = btns[random_index] // EXAMPLE : .ORANGE
    let randombtn = document.querySelector(`.${randomColor}`)

    // GAME SEQ
    gameSeq.push(randomColor)
    btnFlash(randombtn)
}

// WHEN GAME START AND WE CLICK ON THE SCREEN THE BUTTON SPLACE FOR A SECOND CHANGE THE BG TO WHITE 



function btnPress() {
    // console.log('BUTTON WAS PRESS')
    // console.log(this)
    let btn = this
    btnFlash(btn)
    // USER KE AGAIN CLICK KARNE PE FLASH HOGA BG WHITE AGAIN
    userColor = btn.getAttribute("id")
    userSeq.push(userColor)
}

let allBtns = document.querySelectorAll('.btn')
for (btn of allBtns) {
    btn.addEventListener('click', btnPress)
}



function checkAns() {
    // AT EACH LEVEL GAME GENERATE DIFF COLOR 
}