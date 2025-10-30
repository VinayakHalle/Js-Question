console.log("=====================Problem 19: Array Rotation Function===================================")

function rotateArray(arr, k) {
  const n = arr.length;
  const result = [];
  k = k % n;
  for (let i = 0; i < n; i++) {
    result[(i + k) % n] = arr[i];
  }
  return result;
}
console.log(rotateArray([1,2,3,4,5], 2)); // [4,5,1,2,3]
console.log(rotateArray([1,2,3,4,5], 7)); // [4,5,1,2,3]