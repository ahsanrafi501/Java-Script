const arr = [6, 1, 18, 2, 3, 5];
let temp = 0;

for (let j = 0; j < arr.length; j++) {
    for (let i = 0; i <= arr.length -j -1; i++) {
        if (arr[i] > arr[i + 1]) {
            temp = arr[i];
            arr[i] = arr[i + 1];
            arr[i + 1] = temp;
        }
    }
}

console.log(arr);

// arr.sort()
console.log(arr)