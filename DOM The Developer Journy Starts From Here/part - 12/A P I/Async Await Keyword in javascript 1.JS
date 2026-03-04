// async function  :   They always return a promise either it is created or not 
// after return we can apply method liks then and catch

async function greet() {
    // throw "ERROR OCCURE GOT REJECTED STATE" // Error : Rejected state
    return 'HELLO'
    // return "Hello 🖐️" Still Return Promise
}

greet()
.then((result)=>{
    console.log("Promise was resolved")
    console.log(`Result was ${result}`)
})
.catch ((err)=>{
    console.log("Some Error Occured",err)
})

// Return a Promise 
// Promise {<fulfilled>: 'Hello 🖐️'}
// [[Prototype]]: Promise
// [[PromiseState]]: "fulfilled"
// [[PromiseResult]]: "Hello 🖐️"


// They are Two state's
// 1 : function - with some return value so it will return one promise with fullfilled state with return value
// 2 : function - Error occured by chanse so it will be a rejected state




