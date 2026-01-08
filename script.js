const listElement = document.getElementById("list");
const btnElement = document.getElementById("btn");

let clickCount = 0;
let data = [];

async function initData() {
  const res = await fetch("info.json");
  data = await res.json();
}

function loadItem() {
  if (clickCount >= data.length) {
    btnElement.textContent = "No More To Load";
    btnElement.style.backgroundColor = "red";
    btnElement.style.color = "white";
    return;
  }

  const end = Math.min(clickCount + 3, data.length);

  for (let i = clickCount; i < end; i++) {
    const { name, age, location } = data[i];

    const listItem = document.createElement("li");

    listItem.textContent = `Name: ${name}, Age: ${age}, Location: ${location}`;
    listItem.classList.add("list__item");

    listElement.appendChild(listItem);
  }

  clickCount = end;
}

initData();

btnElement.addEventListener("click", loadItem);