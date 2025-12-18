const express = require('express')
const app = express()

const PORT = process.env.PORT || 3010

const rowdy = require('rowdy-logger')
const routesReport = rowdy.begin(app)

app.use(express.json())

app.get('/', async function(req,res){
    res.send({
        "greetings" : "Hello World",
        "Goodbye" : "bye World"
    })
})


app.get('/test/:testing', async (req, res) => {
    console.log(req.params.testing)
    const param = req.params.testing

    res.json({
        "parameter" : param,
        "win" : "You won!"
    })

})

app.listen(PORT, () => {
    console.log(`Listening on port ${PORT}`)
    routesReport.print()
})