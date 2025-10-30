console.log("=======================Problem 5: Dynamic Table Generator (DOM)==============================");

function createTable(data) {
  const table = document.createElement("table");
  table.style.border = "1px solid black";
  data.forEach(rowData => {
    const row = document.createElement("tr");
    rowData.forEach(cellData => {
      const cell = document.createElement("td");
      cell.textContent = cellData;
      cell.style.border = "1px solid black";
      row.appendChild(cell);
    });
    table.appendChild(row);
  });
  document.body.appendChild(table);
}







