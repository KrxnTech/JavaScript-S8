// While loop Always execute
while(true) {
    let Movie = prompt("Guess my Fav Movie (q / Q to Quit) : ");
    if (Movie === 'Q' || Movie === 'q') {
        console.log("Thnx for Playing :)");
        break
    } else {
        // My fav Movie
        if (Movie === 'Avatar') {
            console.log("Yes it was my fav Movie !");
            break;
        } else {
            console.log("Try again ..");
        }
    }
}


// break keyword : Break the loop from his iteration ...
for (let i=1;i<=5;i++) {
    if (i==3) {
        // break; : break at this point
        // continue; : skip this element
    } else {
        console.log(i);
    }
}