function SortBySum(arr: number[][]): number[][]{
    if(!Array.isArray(arr)){
        throw new TypeError("Input must be an array");
    }
    return arr.slice().sort((a: number[], b: number[]) =>{      // creates a copy of an array so the original is not modified.
        const sumA: number = a.reduce((sum:number,n:number) => sum+n,0);   //(a,b) => sumB-sumA. descending order.
        const sumB: number = b.reduce((sum: number, n:number) => sum + n,0);  
        return sumB - sumA;
    });
}
console.log(SortBySum([[2,7], [1,-2,-3], [4]]));