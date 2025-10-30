console.log("==================Problem 13: Custom Pagination simulator===============================")


function paginate(arr, page, pageSize) {
  if (page <= 0 || pageSize <= 0) return [];
  const start = (page - 1) * pageSize;
  const result = [];
  for (let i = start; i < start + pageSize && i < arr.length; i++) {
    result.push(arr[i]);
  }
  return result;
}
console.log(paginate([1,2,3,4,5,6], 2, 3)); 
