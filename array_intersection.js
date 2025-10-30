console.log("==============Problem 7: Array Intersection Finder===========================");

function find_Intersection(arr1, arr2) {
  const result = [];
  for (let i = 0; i < arr1.length; i++) {
    for (let j = 0; j < arr2.length; j++) {
      if (arr1[i] === arr2[j] && !result.includes(arr1[i])) {
        result.push(arr1[i]);
      }
    }
  }
  return result;
}
console.log(find_Intersection([1,2,3,4], [2,4,6,8]));

