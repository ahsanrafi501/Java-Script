const original = [1, 2, 3, 4, 5];
const reversed = [];

for (let i = 0; i < original.length; i++) {
    reversed.unshift(original[i]);
}

console.log(reversed); // Output: [5, 4, 3, 2, 1]
