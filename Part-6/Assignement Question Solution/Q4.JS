function Vowel_conuter(input_string, Vowel_box) {
    // Logic
  let count = 0
  for (let i = 0; i < input_string.length; i++) {
    for (let j = 0; j < Vowel_box.length; j++) {
      if (input_string[i] === Vowel_box[j]) {
        count = count + 1
      }
    }
  }
  return count // Return number of Vowel !
}
console.log(Vowel_conuter('AEIOU', ['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U'])) // Call + Input