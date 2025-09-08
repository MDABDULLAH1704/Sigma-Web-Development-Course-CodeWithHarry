// Website Link:- https://expressjs.com/en/starter/hello-world.html
import express from "express"
// Website Link:- https://www.npmjs.com/package/cors
import cors from "cors"
// Website Link:- https://www.npmjs.com/package/body-parser
import bodyParser from "body-parser"
const app = express()
const port = 3000

app.use(cors())
app.use(bodyParser.json())

app.get('/', (req, res) => {
    res.send('Hello World!')
})

// Website Link:- https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
app.post('/', (req, res) => {
    console.log(req.body)
    res.send('Hello World!')
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})

// Start server.js, Run this (node .\backend\server.js) command in terminal 
