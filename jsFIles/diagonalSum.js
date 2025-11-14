// function sumDiagonal(a){
//     let sum = 0;
//     let row = 0;
//     let col = a.length-1;  //for N*N matrix otherwise [a[0].length]
//     while(row < a.length && col>=0){
//         sum+=a[row][col];
//         row++;
//         col--;
//     }
//     return sum;
// }
// console.log(sumDiagonal([[1,-2,-3],[-4,5,-6],[-7,-8,9]]))


// Major Diagonal Sum
function majorDiagonal(matrix){
    let sum =0;
    for(let i=0;i<matrix.length;i++){
        sum += matrix[i][i];                   //(0,0)(1,1)(2,2)
    }
    return sum;
}
console.log(majorDiagonal([[1,-2,-3],[-4,5,-6],[-7,-8,9]]))

// Minor Diagonal Sum 
function MinorDiagonal(matrix){
    let sum =0; 
    let n = matrix.length;
    for(let i=0;i<n;i++){
        sum += matrix[i][n-1-i];                  //(0,2)(1,1)(2,0)
    }//matrix[i] = 0,1,2  ; n-1-i => 3-1-0,3-1-1,3-1-2 [(2,1,0)]
    return sum;
}
console.log(MinorDiagonal([[1,-2,-3],[-4,5,-6],[-7,-8,9]]))