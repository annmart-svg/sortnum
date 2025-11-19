let numbers = [];
for (let k = 0; k < 10; k++) {
    numbers.push(Math.floor(Math.random() * 101) - 50);
}

let negatives = [];
let positives = [];

for (let num of numbers) {
    if (num < 0) {
        negatives.push(num);
    } else if (num > 0) {
        positives.push(num);
    }
}

console.log(negatives, positives);