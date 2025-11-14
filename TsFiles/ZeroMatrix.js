function ZeroMatrix(a) {
    if (!Array.isArray(a)) {
        throw new TypeError("Invalid");
    }
    var rows = a.length;
    if (rows === 0)
        return a;
    var cols = a[0].length;
    for (var r = 0; r < rows; r++) {
        if (!Array.isArray(a[r]) || a[r].length !== cols) {
            throw new Error("All rows must be arrays of same length");
        }
    }
    var zeroRow = [];
    var zeroCol = [];
    //  record cols and rows containing zeros
    for (var row = 0; row < rows; row++) {
        for (var col = 0; col < cols; col++) {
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
    for (var i = 0; i < zeroRow.length; i++) {
        var r = zeroRow[i];
        for (var c = 0; c < cols; c++) {
            a[r][c] = 0;
        }
    }
    // Pass 3: zero out columns
    for (var i = 0; i < zeroCol.length; i++) {
        var c = zeroCol[i];
        for (var r = 0; r < rows; r++) {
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
