// if, nested if else, and switch !

// if statement : keyword 

// if (some condition) 
{
    // Do something ....
}

// some code after if 


// Question : Traffic light using if only
let light_signal = prompt("Enter Light signal (red / green / yellow) : ");
if (light_signal === "red") {
    console.log("Stop Vehicle !");
}
if (light_signal === "green") {
    console.log("Vehicle go ahead");
}
if (light_signal === "yellow") {
    console.log("Slow Ride");
}

// Question : Traffic light using if and else if ..
let signal = prompt("Enter Light signal (red / green / yellow) : ");
if (signal === "red") {
    console.log("Stop your vehicle !");
} else if (signal === "green") {
    console.log("go ahead");
} else if (signal === "yellow") {
    console.log("Slow your vehicle");
}


// Question : marks Score using if and else if and logical operator !
let marks = prompt("Enter your marks : ")
if (marks >= 80 && marks <= 100) {
    console.log("Execellent");
} else if (marks >= 60 && marks < 80) {
    console.log("Avg");
} else if (marks >= 30 && marks < 60) {
    console.log("Below Avg");
} else if (marks < 30) {
    console.log("fail");
}

// if with else : reduce the condition Writing
let number = 10;
if (number > 0) {
    console.log("Positive");
} else {
    console.log("Negative");
}


// Question Popcorn : Use of if else if and else and logical || or
let size = prompt("What size of popcorn you want ? --- >");
if (size === "XL" || size === "xl") {
    console.log("Thanks for the Purchase Sir ! You have to Pay 250$");
} else if (size === "L" || size === "l") {
    console.log("Thanks for the Purchase Sir ! You have to Pay 200$");
} else if (size === "M" || size === "m") {
    console.log("Thanks for the Purchase Sir ! You have to Pay 100$");
} else if (size === "S" || size === "s") {
    console.log("Thanks for the Purchase Sir ! You have to Pay 50$");
} else {
    console.log("No Thanks i have Popcorn's");
}


// Nested if-else 
if (condition_1) {
    if (condition_2) {
        console.log("statement-1");
    } else {
        console.log("statement-2");
    }
} else {
    console.log("statement-3");
}


let mark = prompt("Enter marks : ");
let percentage = prompt("Enter percentage : ");
if (mark >= 77) {
    console.log("Good marks :)");
    if (percentage >= 77) {
        console.log("Good percentage :)");
    } else {
        console.log("Bad percentage :)");
    }
} else {
    console.log("Bad marks :(");
     if (percentage >= 77) {
        console.log("Good percentage :)");
    } else {
        console.log("Bad percentage :)");
    }
}


// && ----> and operator
// || ----> or operator
// ! -----> not operator
console.log(!true); // false


if ((10>5 && 15>10) || !false) {
    console.log("YES !");
    // YES
}

// Good string question !
let word = prompt("Enter Word : ");
if (word[0] === 'a' && word.length > 3) {
    console.log("Word is Good String !");
} else {
    console.log("Word is not Good String !");
}

// Predict the output !
let num = 12;
if ((number%3===0) && ( (number+1 == 15) || (number-1 == 11) ) ) {
    console.log("Safe ⭐"); // output
} else {
    console.log("unsafe boom ! 💣")
}

// if (true && (false || true))
// if (true &&  true) 
// if (true) 
// true