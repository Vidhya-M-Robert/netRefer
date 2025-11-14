function sumColumns(matrix){
    let result = [];
    for(let col=0;col<matrix[0].length;col++){
        let sum =0;
        for(let row = 0; row<matrix.length;row++){
            sum +=matrix[row][col];
        }
        result.push(sum)
    }
    return result;
}
console.log(sumColumns([[1,2,3,4],[5,6,7,8],[9,2,3,4]]));


function sumRows(a){
    let res = [];
    for(let row = 0; row<a.length;row++){
        let sum =0;
        for(let col = 0; col<a[row].length;col++){
            sum += a[row][col];
        }
        res.push(sum)
    }
    return res;

}
console.log(sumRows([[1,2,3,4],[5,6,7,8],[9,2,3,4]]))