function calculateFactorial(number) {
    if (number < 0) {
        return "Invalid number! please write positive integer.";
    }
    else if (number === 0 || number === 1) {
        return 1;
    }
    else {
        let factorial = 1;
        for (let i = 1; i <= number; i++) {
            factorial = factorial * i;
        }
        return factorial;
    }
}

let num = 4;
let result = calculateFactorial(num);
console.log(`Factorial of ${num} is : ${result}`);