
// Element Selection

const input = document.getElementById("item-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("shopping-list");
const clearCompletedBtn = document.getElementById("clear-completed");

const totalCount = document.getElementById("total-count");
const completedCount = document.getElementById("completed-count");
const remainingCount = document.getElementById("remaining-count");

// State (BONUS object pattern)

let items = JSON.parse(localStorage.getItem("items")) || [];

// Add Item

addBtn.addEventListener("click", () => {
    const value = input.value.trim();
    if (value === "") return;

    items.push({ name: value, completed: false });
    input.value = "";

    saveItems();
    renderList();
});