// Javascript Call stack is LIFO ok ! ✔️

// Last in First Out Data Structure 
// It keeps track of function execution in JavaScript
// Whenever a function is called, it’s pushed onto the stack
// When the function finishes, it’s popped off the stack

function greet() {
    console.log("HELLO")
}
function start() {
    greet()
    console.log("START EXECUTE")
}
start()

// EXAMPLE 

function first() {
    second();
    console.log("First Done");
}

function second() {
    third();
    console.log("Second Done");
}

function third() {
    console.log("Third Done");
}

first();

// Visualization ✔️
// Break Points : How to Debugge any call stack ? ✔️


// JavaScript in Single Threaded Concept ✔️

// JavaScript is single-threaded language, meaning it has one call stack, and can do one task at a time
// 	Only one execution context at a time
// Code runs from top to bottom, one line at a time

// What is the Diff between Single threading or multithreading ❓
// Single threading : Executes one line of code at a time
// One Call Stack 

//  JavaScript itself is single-threaded (only 1 call stack).
// But things like setTimeout, fetch, and DOM events are handled outside JS by the browser's Web APIs,
//  which do run in separate threads!


console.log("A");

setTimeout(() => console.log("B"), 0);

console.log("C");

// Output: A C B


// Call Back Hell 
// A nested structure of callbacks that becomes hard to read, debug, and maintain
getUser(id, function(user) {
  getPosts(user.id, function(posts) {
    getComments(posts[0].id, function(comments) {
      // 😵 hard to manage
    });
  });
});
// To prevent this Use Promises : // A placeholder for a value that will be available in the future (resolved or rejected).
