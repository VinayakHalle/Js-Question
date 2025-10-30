console.log("====================Problem 18: Dynamic dropdown Populator==========================")

async function populateDropdown() {
  const select = document.createElement("select");
  document.body.appendChild(select);
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await res.json();
    if (users.length === 0) {
      select.innerHTML = "<option>No users</option>";
    } else {
      users.forEach(u => {
        const opt = document.createElement("option");
        opt.textContent = u.name;
        select.appendChild(opt);
      });
    }
  } catch {
    select.innerHTML = "<option>Error loading users</option>";
  }
}
