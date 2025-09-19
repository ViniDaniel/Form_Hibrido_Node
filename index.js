const express = require('express')
const app = express()
const cors = require('cors')
const routes = require('./routes/routes')

app.use(cors())

app.use(express.json())
app.use(express.urlencoded({extended : true}))

app.use(express.static('public'))

const conn = require('./db/conn')
conn()

app.set("view engine", "ejs")
app.set("views", "./views")

app.use("/", routes)

app.listen(3000, function() {
    console.log("http://localhost:3000/formulario")
})
