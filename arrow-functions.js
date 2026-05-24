const sumArrayArrow = (arr) => {
  let result = 0;

  for (let i = 0; i < arr.length; i++) {
    result += Number(arr[i]);
  }

  return result;
};

const sumArrayReduce = (arr) =>
  arr.reduce((acc, item) => acc + Number(item), 0);

const numbers = [1, 2, 3, 4, 5];

const strings = ["10", "20", "30"];

console.log("Сума масиву чисел (arrow):", sumArrayArrow(numbers));
console.log("Сума масиву рядків (arrow):", sumArrayArrow(strings));

console.log("Сума масиву чисел (reduce):", sumArrayReduce(numbers));
console.log("Сума масиву рядків (reduce):", sumArrayReduce(strings));
