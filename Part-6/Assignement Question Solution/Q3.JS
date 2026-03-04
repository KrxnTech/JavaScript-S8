function Smart(Array) {
    let max = Array[0].length // 5
    let CityName = Array[0] // Kalol
    for (let i = 0; i < Array.length; i++) {
        if (Array[i].length > max) {
            max = Array[i].length
            CityName = Array[i]
        }
    }
    return `${CityName} Is the Largest Length City Length : ${max} `
}
console.log(Smart(['Kalol' , 'Jamnagar' , 'Baruch' , 'Kuch' , 'Gandhinagar']))
console.log(Smart(['Australia' , 'Germany' , 'United States of America'])) 