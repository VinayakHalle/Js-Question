console.log("==================Problem 12: Dynamic List Reordering(DOM)===================")

function createList(items) {
  const list = document.createElement("ul");
  items.forEach((item, i) => {
    const li = document.createElement("li");
    li.textContent = item;
    const up = document.createElement("button");
    const down = document.createElement("button");
    up.textContent = "↑";
    down.textContent = "↓";
    up.onclick = () => {
      if (li.previousElementSibling)
        list.insertBefore(li, li.previousElementSibling);
    };
    down.onclick = () => {
      if (li.nextElementSibling)
        list.insertBefore(li.nextElementSibling, li);
    };
    li.append(up, down);
    list.appendChild(li);
  });
  document.body.appendChild(list);
}
