// THE FUNCTION CALL STACK CONTROL THE CALLING OF FUNCTION - 1
// VISUALIZING CALL STACK - 2

function one() {
    return 1;
}

function two() {
    return one() + one() // 1+1 = 2
}

function three() {
    let ans = two() + one() // 2 + 1 = 3
    console.log(ans)
}

three() 

// STACK OF THREE ME ANS VARIABLE BHI TRACK HOGA ! INTIALLY ANS KA VALUE UNDEFINE HOGA 