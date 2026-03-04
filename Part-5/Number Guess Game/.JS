let Generator_number = (Math.floor(Math.random() * 10) + 1)
while (true) {
    let user_guess = prompt("Guess a number between 1 to 10 : ");
if (user_guess == Generator_number) {
    console.log("You Guess the Correct Number :)")
    break
} 
}
