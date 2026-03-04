let Matrix_1 = [[1, 1, 1, 1], [2, 2, 2, 2], [3, 3, 3, 3], [4, 4, 4, 4]] // length = 4
let Matrix_2 = [[1, 1, 1, 1], [2, 2, 2, 2], [3, 3, 3, 3], [4, 4, 4, 4]] // length = 4

// Final Result 
// Added_Matrix = [[2, 2, 2, 2], [4, 4, 4, 4], [6, 6, 6, 6], [8, 8, 8, 8]]

let Empty_arr = []
for (let i = 0; i < Matrix_1.length; i++) {
    for (let j = 0; j < Matrix_1[i].length; j++) {
        Empty_arr.push(Matrix_1[i][j] + Matrix_2[i][j])
    }
}
console.log(Empty_arr)


