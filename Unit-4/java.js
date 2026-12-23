function add(a, b) {
    return a + b;
}

function sub(a, b) {
    return a - b;
}

function mul(a, b) {
    return a * b;
}

function div(a, b) {
    if (b === 0) {
        return "0 se divide nahi ho sakta";
    }
    return a / b;
}

document.getElementById("add").addEventListener("click", function () {
    var a = Number(document.getElementById("num1").value);
    var b = Number(document.getElementById("num2").value);
    document.getElementById("result").innerText = "Add: " + a + " + " + b + " = " + add(a, b);
});

document.getElementById("sub").addEventListener("click", function () {
    var a = Number(document.getElementById("num1").value);
    var b = Number(document.getElementById("num2").value);
    document.getElementById("result").innerText = "Subtract: " + a + " - " + b + " = " + sub(a, b);
});

document.getElementById("mul").addEventListener("click", function () {
    var a = Number(document.getElementById("num1").value);
    var b = Number(document.getElementById("num2").value);
    document.getElementById("result").innerText = "Multiply: " + a + " * " + b + " = " + mul(a, b);
});

document.getElementById("div").addEventListener("click", function () {
    var a = Number(document.getElementById("num1").value);
    var b = Number(document.getElementById("num2").value);
    document.getElementById("result").innerText = "Divide: " + a + " / " + b + " = " + div(a, b);
});