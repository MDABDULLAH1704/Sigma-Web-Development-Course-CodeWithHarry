let random = Math.random();

let a, b, c;

// Generate first name
if (random < 0.33) {
    a = "Crazy";
}
else if (random >= 0.34 && random < 0.66) {
    a = "Amazing";
}
else {
    a = "Fire";
}

// Generate second name
random = Math.random();
if (random < 0.33) {
    b = "Engine";
}
else if (random >= 0.34 && random < 0.66) {
    b = "Foods";
}
else {
    b = "Garments";
}

// Generate third name
random = Math.random();
if (random < 0.33) {
    c = "Bros";
}
else if (random >= 0.34 && random < 0.66) {
    c = "Limited";
}
else {
    c = "Hub";
}

let result = `${a}${b}${c}`;
console.log(`Business Name = ${result}`);