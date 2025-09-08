const express = require('express')
const router = express.Router()

// define the home page route
router.get('/', (req, res) => {
    res.send('Shop home page')
})

// define the about route
router.get('/about', (req, res) => {
    res.send('About shop')
})

// define the contact route
router.get('/contact', (req, res) => {
    res.send('contact shop')
})

module.exports = router