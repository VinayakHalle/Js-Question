console.log('===================Problem 10: Deep Array Flatten======================')

function flattenArray(arr, result = []) {
  for (let item of arr) {
    if (Array.isArray(item)) flattenArray(item, result);
    else result.push(item);
  }
  return result;
}
console.log(flattenArray([1, [2, [3, 4], 5], 6])); // [1,2,3,4,5,6]
