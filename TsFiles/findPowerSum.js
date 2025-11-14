function findSum(num) {
    if (typeof num !== "number" || !Number.isInteger(num) || num <= 0) {
        return "Invalid";
    }
    var sum = 0n;
    var MOD = Math.pow(10n, 10n);
    for (var i = 1; i <= num; i++) {
        var base = BigInt(i);
        var pow = 1n;
        for (var j = 0; j < i; j++) {
            pow = (pow * base) % MOD;
        }
        sum = (sum + pow) % MOD;
    }
    return sum.toString().padStart(10, "0");
    // let lastTen = sum.toString().padStart(10,"0");
    //     return Number(lastTen);
}
console.log(findSum(1000));
console.log(findSum(1));
console.log(findSum(15));
