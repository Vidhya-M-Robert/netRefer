// SQUARE MATRIX ONLY
// function TransposeMatrix(matrix){
//     for(let row =0;row< matrix.length;row++){
//         for(let col = row+1;col<matrix.length;col++){
//             let temp = matrix[row][col];
//             matrix[row][col] = matrix[col][row];
//             matrix[col][row] = temp;
//         }
//     }
//     console.log(matrix)
// }
// TransposeMatrix([[1,2,3],[4,5,6],[7,8,9]])
// TransposeMatrix([[1,2],[2,1]])

//ALL MATRIX INCLUDING NON-SQUARE MATRIX

function matrixTranspose(matrix){
     let rows = matrix.length;          //Number of rows
     let cols = matrix[0].length;       //Number of cols
     let result = [];
     for(let col=0;col<cols;col++){
        let newRow = [];
        for(let row=0;row<rows;row++){
            newRow.push(matrix[row][col])
        }
        result.push(newRow);
     }
     return result;
}
console.log(matrixTranspose([[1,2,3],[4,5,6]]))