let history = [];
let memory = 0;

function append(value) {
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function deleteLast() {
    let display = document.getElementById("display").value;
    document.getElementById("display").value = display.slice(0, -1);
}

function calculate() {
    try {
        let display = document.getElementById("display").value;
        let result = eval(display);
        document.getElementById("display").value = result;
        addToHistory(display + " = " + result);
    } catch {
        document.getElementById("display").value = "Error";
    }
}

function addToHistory(entry) {
    history.unshift(entry);
    if (history.length > 5) history.pop();
    updateHistoryUI();
}

function updateHistoryUI() {
    let list = document.getElementById("history-list");
    list.innerHTML = "";
    history.forEach(item => {
        let li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
    });
}

// Memory Functions
function memoryAdd() {
    let value = Number(document.getElementById("display").value);
    memory += value;
}

function memorySubtract() {
    let value = Number(document.getElementById("display").value);
    memory -= value;
}

function memoryRecall() {
    document.getElementById("display").value = memory;
}

function memoryClear() {
    memory = 0;
}
