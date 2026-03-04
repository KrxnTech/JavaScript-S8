// Nested loops
for (let i=1; i<=3; i++) {
    console.log(`outer  loop ${i}`);
    for (let j=1; j<=3; j++) {
        console.log(j)
    }
}
// Nested loops
// i = 1 / 2 / 3
for (let i=1; i<=3; i++) {
    // Reintialise Always ... j = 1
    console.log(`outer  loop ${i}`);
    for (let j=1; j<=i; j++) {
        console.log(j)
    }
}