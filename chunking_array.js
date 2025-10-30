console.log("====================Problem 1: Array Chunking Function=======================");


function chunkArray(arr, size) {
  if (!Array.isArray(arr) || size <= 0) return [];
  let result = [];
  for (let i = 0; i < arr.length; i += size) {
    let chunk = [];
    for (let j = i; j < i + size && j < arr.length; j++) {
      chunk.push(arr[j]);
    }
    result.push(chunk);
  }
  return result;
}

console.log(chunkArray([1, 2, 3, 4, 5, 6], 2));
