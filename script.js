// ✅ Task 7: DOM Manipulation

// Selecting elements using DOM methods
const mainTitle = document.getElementById("mainTitle");
const desc = document.querySelector("#desc");
const statusText = document.getElementById("statusText");
const taskList = document.getElementById("taskList");

const changeTextBtn = document.getElementById("changeTextBtn");
const changeColorBtn = document.getElementById("changeColorBtn");
const toggleThemeBtn = document.getElementById("toggleThemeBtn");
const addItemBtn = document.getElementById("addItemBtn");
const removeItemBtn = document.getElementById("removeItemBtn");

// ✅ Change text dynamically
changeTextBtn.addEventListener("click", () => {
  mainTitle.textContent = "DOM Updated Successfully ✅";
  statusText.textContent = "✅ Title text changed!";
  console.log("Title changed");
});

// ✅ Change style dynamically
changeColorBtn.addEventListener("click", () => {
  mainTitle.style.color = "purple";
  desc.style.fontWeight = "bold";
  statusText.textContent = "🎨 Color changed!";
  console.log("Color changed");
});

// ✅ Toggle class using JavaScript
toggleThemeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  statusText.textContent = "🌙 Theme toggled!";
  console.log("Theme toggled");
});

// ✅ Add a new list item dynamically
addItemBtn.addEventListener("click", () => {
  const newItem = document.createElement("li");
  newItem.textContent = "New Task Added ✅";
  taskList.appendChild(newItem);

  statusText.textContent = "➕ Task item added!";
  console.log("Item added");
});

// ✅ Remove last list item dynamically
removeItemBtn.addEventListener("click", () => {
  if (taskList.lastElementChild) {
    taskList.removeChild(taskList.lastElementChild);
    statusText.textContent = "➖ Last task removed!";
    console.log("Item removed");
  } else {
    statusText.textContent = "⚠️ No items to remove!";
    console.log("No items left");
  }
});
