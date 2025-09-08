console.log("I am a tutorial on Function")


// 1
function nice(name) {
    console.log("Hey " + name + " you are nice.")
    console.log("Hey " + name + " you are good.")
}
nice("Harry")
nice("Ali")


// 2
function sum(a, b) {
    console.log(a + b)
}
sum(3, 5)


// 3
function sum2(c, d, e = 3) {
    return c + d + e
}
console.log(sum2(2, 2, 2))
result1 = sum2(3, 4)
result2 = sum2(7, 5)
result3 = sum2(3, 12, 1)
console.log("The sum of these numbers is:", result1)
console.log("The sum of these numbers is:", result2)
console.log("The sum of these numbers is:", result3)


// Arrow Function
const func1 = (x) => {
    console.log("I am an arrow function", x)
}
func1(34);
func1(44);
func1(54);