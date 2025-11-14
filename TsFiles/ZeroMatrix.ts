function ZeroMatrix(a: number[][]): number[][]{
     if(!Array.isArray(a)){
        throw new TypeError("Invalid");
     }
     const rows = a.length;
     if(rows === 0) return a;
     const cols = a[0].length;

     for(let r =0;r < rows;r++){
        if(!Array.isArray(a[r]) || a[r].length !== cols){
            throw new Error("All rows must be arrays of same length");
        }
     }
        const zeroRow: number[] = [];
        const zeroCol: number[] = [];

    //  record cols and rows containing zeros
    for(let row=0;row<rows;row++){
        for(let col=0;col<cols;col++){
         if (a[row][col] === 0) {   
             if (!zeroRow.includes(row)) {
                    zeroRow.push(row);
                }

                // add c only if not already added
                if (!zeroCol.includes(col)) {
                    zeroCol.push(col);
                }
            }
        }
    }
   for (let i = 0; i < zeroRow.length; i++) {
        const r = zeroRow[i];
        for (let c = 0; c < cols; c++) {
            a[r][c] = 0;
        }
    }

    // Pass 3: zero out columns
    for (let i = 0; i < zeroCol.length; i++) {
        const c = zeroCol[i];
        for (let r = 0; r < rows; r++) {
            a[r][c] = 0;
        }
    }

    return a;

}
console.log(ZeroMatrix([
  [1, 2, 3, 4],
  [5, 6, 7, 0],
  [9, 2, 0, 4]
]));
