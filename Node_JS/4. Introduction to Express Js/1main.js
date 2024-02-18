const express = require('express');   // Express import
const app = express();   // app defined 
const port = 3000;   // port select


// For serve file from folder(name = public), use this
app.use(express.static('public'))    // 

// serve file 
app.get("/file", (req, res) => {
    console.log("Hey its index")
    res.sendFile('public/harry.txt', { root: __dirname })
})


// app.get or app.post or app.put or app.delete(path, handler)    // 
app.get('/', (req, res) => {
    res.send('Hello World! 2')
})

app.get('/about', (req, res) => {
    res.send('About Us')
})

app.get('/contact', (req, res) => {
    res.send('Hello Contact me!')
})

app.get('/blog', (req, res) => {
    res.send('Hello blog!')
})


// 
app.get('/blog/:slug', (req, res) => {
    // logic to fetch {slug} from the db    // 
    // For URL: http://localhost:3000/blog/intro-to-padosi?mode=dark&region=in    // 
    console.log(req.params)   // will output { slug: 'intro-to-padosi' }
    console.log(req.query)   // will output { mode: 'dark', region: 'in' }

    res.send(`hello ${req.params.slug}`)
})

// app.get('/blog/intro-to-js', (req, res) => {     // 
//     // logic to fetch intro to js from the db     //  
//     res.send('Hello intro-to-js!')
// })     //

// app.get('/blog/intro-to-python', (req, res) => {     //
//     // logic to fetch intro to python from the db     //
//     res.send('Hello intro-to-python!')     //
// })     //


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})