function SortBySum(arr) {
    if (!Array.isArray(arr)) {
        throw new TypeError("Input must be an array");
    }
    return arr.slice().sort(function (a, b) {
        var sumA = a.reduce(function (sum, n) { return sum + n; }, 0); //(a,b) => sumB-sumA. descending order.
        var sumB = b.reduce(function (sum, n) { return sum + n; }, 0);
        return sumB - sumA;
    });
}
console.log(SortBySum([[2, 7], [1, -2, -3], [4]]));
