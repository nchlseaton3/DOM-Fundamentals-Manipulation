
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

// Event Delegation for List

list.addEventListener("click", (event) => {
    const action = event.target.dataset.action;
    const index = event.target.dataset.index;

    if (!action) return;

    if (action === "toggle") {
        items[index].completed = !items[index].completed;
    }

    if (action === "delete") {
        items.splice(index, 1);
    }

    saveItems();
    renderList();
});

// Clear Completed Items

clearCompletedBtn.addEventListener("click", () => {
    items = items.filter(item => !item.completed);
    saveItems();
    renderList();
});


// Initial Render

renderList();