module.exports = function factorial(n) {
    if (!Number.isInteger(n) || n < 0) {
        throw new RangeError("Factorial requires a non-negative integer");
    }

    let result = 1;
    for (let i = 2; i <= n; i += 1) {
        result *= i;
    }
    return result;
};
