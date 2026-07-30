const STORAGE_KEY = "shopping-list-items";

const form = document.getElementById("add-form");
const input = document.getElementById("item-input");
const list = document.getElementById("item-list");
const emptyMessage = document.getElementById("empty-message");
const itemCount = document.getElementById("item-count");
const clearCheckedBtn = document.getElementById("clear-checked");

function loadItems() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveItems(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

let items = loadItems();

function render() {
  list.innerHTML = "";

  for (const item of items) {
    const li = document.createElement("li");
    li.className = "item" + (item.checked ? " checked" : "");
    li.dataset.id = item.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = item.checked;
    checkbox.addEventListener("change", () => toggleItem(item.id));

    const text = document.createElement("span");
    text.className = "item-text";
    text.textContent = item.text;

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.type = "button";
    deleteBtn.textContent = "✕";
    deleteBtn.setAttribute("aria-label", "삭제");
    deleteBtn.addEventListener("click", () => deleteItem(item.id));

    li.append(checkbox, text, deleteBtn);
    list.appendChild(li);
  }

  emptyMessage.style.display = items.length === 0 ? "block" : "none";

  const checkedCount = items.filter((i) => i.checked).length;
  itemCount.textContent = items.length
    ? `총 ${items.length}개 · 완료 ${checkedCount}개`
    : "";
}

function addItem(text) {
  items.push({ id: Date.now().toString(), text, checked: false });
  saveItems(items);
  render();
}

function toggleItem(id) {
  const item = items.find((i) => i.id === id);
  if (item) {
    item.checked = !item.checked;
    saveItems(items);
    render();
  }
}

function deleteItem(id) {
  items = items.filter((i) => i.id !== id);
  saveItems(items);
  render();
}

function clearChecked() {
  items = items.filter((i) => !i.checked);
  saveItems(items);
  render();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addItem(text);
  input.value = "";
  input.focus();
});

clearCheckedBtn.addEventListener("click", clearChecked);

render();
