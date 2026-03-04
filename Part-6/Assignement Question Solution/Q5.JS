// We have to Use (End - start + 1) For the range...
function Smart(Start , End) {
    return Math.floor( Math.random() * (End-Start+1) ) + Start
}

console.log(Smart(1,5))