let a = [1,2];
let b = [3,4];
let c = [5,6];
let nested_array = [a,b,c];
for (let i=0;i<nested_array.length;i++) {
  console.log(nested_array[i])
}

// (2) [1, 2]
// (2) [3, 4]
// (2) [5, 6]


console.log(nested_array[0]) // [1,2]
console.log(nested_array[0].length) // 2
console.log(nested_array[0][0]) // 1



let row_1 = ['X',' ','O'];
let row_2 = [' ','X',' '];
let row_3 = ['O',' ','X'];
let game_box = [row_1,row_2,row_3];
for (let i=0; i<game_box.length; i++) {
  console.log(game_box[i])
}


// ["X", " ", "O"]
// [" ", "X", " "]
// ["O", " ", "X"]