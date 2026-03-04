let todo = []; // Empty todo
let req = prompt("please enter your request"); // Add req

while(true) {

    // leave todo
    if (req === 'quit') {
        console.log('Quitting App');
        break;
    }


    // print todo
    if (req === 'list') {
        console.log("-------------------")
        for (let i=0 ; i<todo.length ; i++) {
            console.log(i,todo[i])
        }
        console.log("-------------------")


    // print add todo
    } else if (req === 'add') {
        let task = prompt("please enter the task you want to add");
        todo.push(task)
        console.log("task added");
    } 

    // delete todo 
    else if (req === 'delete') {
        let idx = prompt('Enter idx : ')
        todo.splice(idx,1)
        console.log('Task deleted')
    } 

    // invalid input
    else {
        console.log("Invali Request")
    }

} 