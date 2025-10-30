console.log("====================Problem 14: Nestem Loop Pattern Generator============================")

function pattern(n) {
  if (n <= 0) return "";
  let str = "";
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= i; j++) {
      str += j + (j < i ? " " : "");
    }
    if (i < n) str += "\n";
  }
  return str;
}
console.log(pattern(4));
