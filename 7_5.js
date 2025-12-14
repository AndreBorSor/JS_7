function getUniqueSortedNumbers(numbers) {
  return [...new Set(numbers)].sort((a, b) => a - b);
}
const arr = [5, 3, 45, 8, 3, 1, 30, 5, 7, 6, 8, 15, 30];
const result = getUniqueSortedNumbers(arr);
console.log(result);
