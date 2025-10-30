console.log("===================Problem 3: Custom Date Range Generator=======================");

function generateDateRange(startDate, endDate) {
  if (startDate > endDate) return "Invalid";

  let dates = [];
  let current = new Date(startDate);

  while (current <= endDate) {
    let day = String(current.getDate()).padStart(2, "0");
    let month = String(current.getMonth() + 1).padStart(2, "0");
    let year = current.getFullYear();
    dates.push(`${day}-${month}-${year}`);
    current.setDate(current.getDate() + 1);
  }

  return dates;
}

console.log(generateDateRange(new Date("2025-10-01"), 
new Date("2025-10-03")));

