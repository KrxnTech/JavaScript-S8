const obj = {
    name : 'krishna',
    age : 19,
    add : 'Guj',
}
// console.log(obj.add)
obj.add = 'Kalol'
console.log(obj['add'])

console.log(obj.gender) // Not availabel | But we can Add
// Using Update Method

obj.gender = 'Male'
console.log(obj.gender)

console.log(obj)


obj.name = 'Aman'
obj.clg = 'GU'
console.log(obj)


obj.marks = [50,60,70,80,100]
console.log(obj)


// Delete Keyword in js to delete a key value pair !
delete obj.gender 
console.log(obj)
