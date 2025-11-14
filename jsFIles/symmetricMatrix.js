function DetectSymmetry(matrix){
    if(!Array.isArray(matrix) || matrix.length === 0 || !Array.isArray(matrix[0])){
        return {horizontal: false, vertical:false,diagonal:false}
    }
    var rows = matrix.length;    //store number of rows
    var cols = matrix[0].length; //store the number of columns using the first row length
    for (let r = 0; r < rows; r++) {
    if (!Array.isArray(matrix[r]) || matrix[r].length !== cols) {
      return { horizontal: false, vertical: false, diagonal: false };
    }
  }
    var horizontal = true;
    for(var i=0;i<Math.floor(rows/2);i++){        //checks the top halfs
        var top = matrix[i];       //fetches the row at index i.
        var bottom = matrix[rows - 1 - i]; //fetches corresponding bottom row.This identifies the pair to compare. (row-1 => last valid row index,now subtract i to move upward from the bottom)
        if(!Array.isArray(top) || !Array.isArray(bottom) || top.length !== bottom.length){
            horizontal = false;
            break;
        }
        for(var j=0;j<top.length;j++){       //iterates over each element index in the top row.as we checked the length we can index through bottom[j]
            if(top[j] !==bottom[j]){
                horizontal = false;
                break;
            }
        }
        if(!horizontal){
            break;
        }
    }
    var vertical = true;
    for(var r=0;r < rows;r++){
       var row = matrix[r]; 
       for(var c=0;c<Math.floor(cols/2);c++){
        if(row[c]!== row[cols-1-c]){
            vertical = false;
            break;
        }
    }
        if(!vertical)break;
    }

    let diagonal = true;
    if(rows !==cols){         // a matrix is diagonally symmetric if M[i][j] === M[j][i]
        diagonal = false;
    }
    else{
        for(var i=0;i<rows;i++){
            for(var j=i+1;j<cols;j++){
                if(matrix[i][j] !== matrix[j][i]){
                    diagonal = false;
                    break;
                }
            }
            if(!diagonal)break;
        }
    }
    return{horizontal,vertical,diagonal};
}