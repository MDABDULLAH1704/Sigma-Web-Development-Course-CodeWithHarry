use("CrudDb")

// 1. how to Create collection
db.createCollection("courses")

// db.courses.insertOne({
//     name: "Harrys web dev free course",
//     price: 0,
//     assignments: 12,
//     projects: 45
// })

// db.courses.insertMany([
//     {
//         "name": "Harry's Web Dev Free Course",
//         "price": 0,
//         "assignments": 12,
//         "projects": 45
//     },
//     {
//         "name": "Programming Basics Crash Course",
//         "price": 0,
//         "assignments": 8,
//         "projects": 30
//     },
//     {
//         "name": "Graphic Design Fundamentals",
//         "price": 0,
//         "assignments": 15,
//         "projects": 40
//     },
//     {
//         "name": "Data Science Introductory Workshop",
//         "price": 0,
//         "assignments": 10,
//         "projects": 35
//     },
//     {
//         "name": "Mobile App Development Bootcamp",
//         "price": 0,
//         "assignments": 20,
//         "projects": 50
//     },
//     {
//         "name": "Python for Beginners",
//         "price": 0,
//         "assignments": 12,
//         "projects": 25
//     },
//     {
//         "name": "Web Design Essentials",
//         "price": 0,
//         "assignments": 15,
//         "projects": 42
//     },
//     {
//         "name": "Machine Learning Foundations",
//         "price": 0,
//         "assignments": 18,
//         "projects": 48
//     },
//     {
//         "name": "Cybersecurity Basics Workshop",
//         "price": 0,
//         "assignments": 10,
//         "projects": 38
//     },
//     {
//         "name": "Digital Marketing Crash Course",
//         "price": 0,
//         "assignments": 14,
//         "projects": 40
//     }
// ]
// )


// 2. Read
// let a = db.courses.find({price: 0})
// console.log(a)
// console.log(a.count())
// console.log(a.toArray())

// let b = db.courses.findOne({price: 0})
// console.log(b)


// 3. Update
// db.courses.updateOne({price: 0}, {$set:{price: 100}})
// db.courses.updateMany({price: 0}, {$set:{price: 1000}})


// 4. Delete
// db.courses.deleteOne({price: 100})
// db.courses.deleteOne({price: 1000})
db.courses.deleteMany({ price: 1000 })