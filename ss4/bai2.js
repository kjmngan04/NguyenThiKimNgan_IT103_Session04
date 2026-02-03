let sum = 0;
let n;
for (n = 1; n < 51; n++) {
    if (n % 3 === 0){
        console.log("Fizz");
        sumFizz += n;
    } else if (n % 5 === 0) {
        console.log("Buzz");
    } else if (n % 3 === 0 && n % 5 === 0) {
        console.log("FizzBuzz");
    } else {
        console.log(n);
    }
}

console.log("Tổng các số in ra 'Fizz' là:", sum);