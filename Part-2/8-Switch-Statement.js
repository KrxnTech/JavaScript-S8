// Used when we have have some fixed values that we need to compare !
// Method used to write condition BUT 🔥 when we have fixed variable 🥲 :

let color = "red";
switch(color) {
    case "red" :
        console.log("stop");
        break;
    case "yellow" :
        console.log("slow down");
        break;
    case "green" :
        console.log("GO");
        break;
    default :
        console.log("Broken Light !");
}


// Week Example Switch Statement !
let day = prompt("Enter date (1 to 7) : ");
switch(day) {
    case "1":
        console.log("Monday");
        break;
    case "2":
        console.log("Tuesday");
        break;
    case "3":
        console.log("Wednesday");
        break;
    case "4":
        console.log("Thursday");
        break;
    case "5":
        console.log("Friday");
        break;
    case "6":
        console.log("Saturday");
        break;
    case "7":
        console.log("Sunday");
        break;
    default :
        console.log("No Day found !");
}