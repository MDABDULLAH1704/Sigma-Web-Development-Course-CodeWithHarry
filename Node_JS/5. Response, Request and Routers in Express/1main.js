const express = require('express')
const path = require("path");
const blog = require('./routes/blog')
const shop = require('./routes/shop')

const app = express()
const port = 3000


// For serve file(Make a folder named public)   
// app.use(express.static('public'))
app.use(express.static(__dirname + '/public'));


// For serve file(Make a folder named routes) in organized way   
app.use('/blog', blog)
app.use('/shop', shop)


// get request
app.get('/', (req, res) => {
    console.log("Hey its a get request")
    res.send('Hello World 21!')
})

// post request
app.post('/', (req, res) => {
    console.log("Hey its a post request")
    res.send('Hello World post!')
})

// put request
app.put('/', (req, res) => {
    console.log("Hey its a put request")
    res.send('Hello World put!')
})

// serve HTML file 1
app.get("/index", (req, res) => {
    console.log("Hey its index")
    res.sendFile('public/index.html', { root: __dirname })
})

// serve HTML file 2
app.get("/index2", (req, res) => {
    console.log("Hey its index")
    res.sendFile('public/myPage.html', { root: __dirname })
})

// serve API file
app.get("/api", (req, res) => {
    res.json({ a: 1, b: 2, c: 3, d: 4, name: ["harry", "jerry"] })
})


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})