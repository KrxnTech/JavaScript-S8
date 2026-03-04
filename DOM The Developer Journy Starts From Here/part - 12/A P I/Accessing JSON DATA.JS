// JSON Data in the form of String 
let JsonData = '{"fact":"A catS nose is as unique as a humanS fingerprint.","length":51}'
console.log(JsonData.fact) // undefined
console.log(typeof(JsonData)) // string
// Method used to convert this into JS Object
let JsonResult = JSON.parse(JsonData)
console.log(typeof(JsonResult))  // JS object
console.log(JsonData.fact)

// parse : JsonData to JsonObject

// stringify : Json obj to Json Data 
let JsonDeTa = {
    name : "Krishna",
    age : 19,
    class : "XI"
}
console.log(JSON.stringify(JsonDeTa)) // {"name":"Krishna","age":19,"class":"XI"}


let DATA_JSON = {
    string_data : "name : Krishna",
    numeri_data : "age : 19",
}
console.log(typeof(DATA_JSON)) // JS object
let JSON_final = JSON.stringify(DATA_JSON)
console.log(JSON_final)
console.log(typeof(JSON_final)) // string or JSON 