require('dotenv').config()
const { configDotenv } = require('dotenv')
const express = require('express')
const app = express()

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
    res.send("Welcome to Twitter Web")
})

app.get('/login', (req, res) => {
    res.send("<h1>Please login to the page</h1>")
})

app.get('/youtube', (req, res) => {
    res.send("<h2>Welcome to YouTube Web</h2")
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port`)
})
