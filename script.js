const display = document.getElementById('calc-display');
const errorDisplay = document.getElementById('error-message');
const historyList = document.getElementById('history-list');

function appendNumber(num) {
    clearError();
    // Prevent multiple decimals in one number
    if (num === '.' && display.value.includes('.')) return;
    display.value += num;
}

function appendOperator(op) {
    clearError();
    if (display.value === "") return;
    const lastChar = display.value.slice(-1);
    if (['+', '-', '*', '/'].includes(lastChar)) {
        display.value = display.value.slice(0, -1) + op;
    } else {
        display.value += op;
    }
}

function allClear() {
    display.value = "";
    clearError();
}

function clearLast() {
    display.value = display.value.slice(0, -1);
    clearError();
}

function calculate() {
    try {
        if (display.value.includes('/0')) {
            throw new Error("Division by zero is not allowed.");
        }
        
        const result = eval(display.value);
        if (result === undefined) return;

        const expression = display.value;
        display.value = result;
        updateHistory(expression, result);
    } catch (e) {
        showError(display.value === "" ? "" : "Invalid mathematical expression.");
    }
}

function updateHistory(expr, res) {
    const emptyMsg = document.querySelector('.empty-msg');
    if (emptyMsg) emptyMsg.remove();

    const li = document.createElement('li');
    li.className = 'history-item';
    li.innerHTML = `<span>${expr}</span><strong>${res}</strong>`;
    li.onclick = () => { display.value = res; clearError(); };
    historyList.prepend(li);
}

function showError(msg) { errorDisplay.innerText = msg; }
function clearError() { errorDisplay.innerText = ""; }