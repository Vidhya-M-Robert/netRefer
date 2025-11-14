function findSum(num: number | string): number | string{
    if(typeof num!== "number" || !Number.isInteger(num) || num <= 0){
        return "Invalid";
    }
   let sum: bigint = 0n;
   let MOD: bigint = 10n ** 10n;
   for(let i=1;i<=num;i++){
   let base = BigInt(i);
   let pow = 1n;
   for(let j=0;j<i;j++){
    pow = (pow*base) % MOD;
   }
   sum = (sum + pow) % MOD
}
return sum.toString().padStart(10, "0");
// let lastTen = sum.toString().padStart(10,"0");
//     return Number(lastTen);
}
console.log(findSum(1000));
console.log(findSum(1));
console.log(findSum(15));

