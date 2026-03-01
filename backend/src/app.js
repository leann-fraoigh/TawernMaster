import express from 'express'; // TODO what with imports in Node?
import data from '../recipes.json' with { type: 'json' }; 

const app = express()
const port = 3000

app.get('/recipes', (req, res) => {

  res.send(data)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
