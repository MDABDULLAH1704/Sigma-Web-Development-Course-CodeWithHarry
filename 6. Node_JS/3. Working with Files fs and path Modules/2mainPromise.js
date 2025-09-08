import fs from "fs/promises"

// Module ke under directly 'await' use kar sakte hai.
let a = await fs.readFile("harry.txt")

let b = await fs.appendFile("harry.txt", "\n\nthis is amazing promise 1")
console.log(a.toString(), b)

let c = await fs.readFile("harry2.txt")

let d = await fs.appendFile("harry2.txt", "\n\nthis is amazing promise 2")
console.log(c.toString(), d)