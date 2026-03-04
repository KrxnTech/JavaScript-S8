function getUniquechar(string) {
    // Logic !
    let unique = ""
    for (char of string) {
        if (!unique.includes(char)) {
            unique = unique + char
        }
    }
    return unique
}

console.log(getUniquechar('abcdabcdefgggh')) // function call