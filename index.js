require('dotenv').config()
const express = require('express');
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/instagram', (req, res) => {
    res.send('__ansari__abdullah')
})

app.get('/login', (req, res) => {
    res.send('<h1>Please Login</h1>')
})

app.get('/admin', (req, res) => {
    res.send('<p>Abdullah aur Backend</p>')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})