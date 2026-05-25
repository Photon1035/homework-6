function sumArray(arr) {
  let result = 0;

  for (let i = 0; i < arr.length; i++) {
    result += Number(arr[i]);
  }

  return result;
}

const numbers = [1, 2, 3, 4, 5];

const strings = ["10", "20", "30"];

console.log("Сума масиву чисел:", sumArray(numbers));
console.log("Сума масиву рядків:", sumArray(strings));

const mixedStrings = ["hello", "world"];
console.log("Сума нечислових рядків:", sumArray(mixedStrings));
