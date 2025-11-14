function solve(a){
   let zeroRow = [], zeroCol=[];
   for(let row =0;row<a.length;row++){
    for(let col=0;col<a[0].length;col++){
        if(a[row][col] === 0){
            zeroCol.push(col);
            zeroRow.push(row);
        }
    }
   }
   for(let row=0;row<zeroRow.length;row++){
    for(let col=0;col<a[0].length;col++){
       a[zeroRow[row]][col] = 0;
    }
   }
   for(let col=0;col<zeroCol.length;col++){
    for(let row=0;row<a.length;row++){
       a[row][zeroCol[col]] = 0;
    }
   }
//    console.log(zeroRow,zeroCol)
console.log(a)
};
solve([[1,2,3,4],[5,6,7,0],[9,2,0,4]])