const display = document.getElementById("display");

function appendValue(val) {
    display.value += val;
}

function clearDisplay() {
    display.value = "";
}

function toggleSign() {
    if (display.value !== "") {
        display.value = (-parseFloat(display.value)).toString();
    }
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}
function toggleSign() {
    let input = document.querySelector(".input");
    if (input.value) {
        input.value = String(-parseFloat(input.value));
    }
}

