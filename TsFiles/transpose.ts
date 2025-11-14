function matrixTranspose(matrix:number[][]): number[][]{
    let rows: number = matrix.length;
    let cols: number = matrix[0].length;
    let result : number[][] = [];
    for(let col =0; col< cols;col++){
        let newRow: number[] = [];
        for(let row=0;row<rows;row++){
          newRow.push(matrix[row][col])  
        }
    result.push(newRow);
    }
return result;
}
console.log(matrixTranspose([[1,2,3],[4,5,6]]))