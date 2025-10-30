console.log("==================Problem 2: Nested Object Property Sum================================");

function sumNestedProperty(arr, prop) {
  let total = 0;
  for (let obj of arr) {
    if (typeof obj[prop] === "number") total += obj[prop];
    if (obj.children) total += sumNestedProperty(obj.children, prop);
  }
  return total;
}

console.log(sumNestedProperty([
  { id: 1, value: 10 },
  { id: 2, value: 20, children: [{ value: 5 }] }
], "value")); 

