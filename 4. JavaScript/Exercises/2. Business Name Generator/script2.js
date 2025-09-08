function printRandomName(names) {
    let randomName = Math.floor(Math.random() * names.length);
    return names[randomName];
}

let firstName = ["Crazy", "Amazing", "Fire"];
let result1 = printRandomName(firstName);

let secondName = ["Engine", "Foods", "Garments"];
let result2 = printRandomName(secondName);

let thirdName = ["Bros", "Limited", "Hub"];
let result3 = printRandomName(thirdName);

console.log(`${result1}${result2}${result3}`);