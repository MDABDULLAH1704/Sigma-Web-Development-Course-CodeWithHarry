function displayOutput1(message) {
    let h1Element = document.getElementById("output1");
    h1Element.textContent = message;
}
function displayOutput2(message) {
    let h1Element = document.getElementById("output2");
    h1Element.textContent = message;
}
function displayOutput3(message) {
    let h1Element = document.getElementById("output3");
    h1Element.textContent = message;
}
function displayOutput4(message) {
    let h1Element = document.getElementById("output4");
    h1Element.textContent = message;
}
function displayOutput5(message) {
    let h1Element = document.getElementById("output5");
    h1Element.textContent = message;
}

function first() {
    setTimeout(() => {
        displayOutput1("Initializing Hacking...");
    }, 1000);
    setTimeout(() => {
        displayOutput2("Reading your Files...");
    }, 3000);
    setTimeout(() => {
        displayOutput3("Password files Detected...");
    }, 5000);
    setTimeout(() => {
        displayOutput4("Sending all passwords and personal files to server...");
    }, 7000);
    setTimeout(() => {
        displayOutput5("Cleaning up...");
    }, 10000);
}

first()