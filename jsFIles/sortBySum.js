function sortBySum(arr){
    return arr.slice().sort((a,b) =>{
        const sumA = a.reduce((sum,n)=> sum + n, 0);
        const sumB = b.reduce((sum,n)=>sum + n, 0);
        return sumB - sumA;
    });
}
console.log(sortBySum([[2,7], [1,2,3], [4]]));