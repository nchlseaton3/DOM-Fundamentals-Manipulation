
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

// Helper Functions

function updateStats() {
    totalCount.textContent = items.length;
    completedCount.textContent = items.filter(i => i.completed).length;
    remainingCount.textContent = items.filter(i => !i.completed).length;
}

function renderList() {
    list.innerHTML = "";

    items.forEach((item, index) => {
        const li = document.createElement("li");
        if (item.completed) li.classList.add("completed");

        li.innerHTML = `
            <span>${item.name}</span>
            <div class="item-buttons">
                <button data-action="toggle" data-index="${index}">✓</button>
                <button data-action="delete" data-index="${index}">✕</button>
            </div>
        `;

        list.appendChild(li);
    });

    updateStats();
}

// Add Item

addBtn.addEventListener("click", () => {
    const value = input.value.trim();
    if (value === "") return;

    items.push({ name: value, completed: false });
    input.value = "";

    saveItems();
    renderList();
});


// Initial Render

renderList();