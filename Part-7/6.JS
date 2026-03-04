// Set interval !
let id_1 = setInterval(() => {
    console.log('Apna College')
}, 2000);
console.log('Just Coming !')


// after 2 second function execute | print | Again function execute | print ..... Repeat



let id_2 = setInterval(() => {
    console.log('Physics Wallah')
}, 2000);
console.log('Just Coming !')




let id = setInterval(() => {
    console.log('ApnaCollege')
}, 2000);
// Stop the interval
setTimeout(() => {
    clearInterval(id)
    console.log('Interval Stoppe')
}, 4000);