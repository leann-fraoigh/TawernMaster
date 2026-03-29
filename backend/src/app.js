import express from 'express'; // TODO what with imports in Node?
import { getRecipes, getRecipesById } from './db.js';

const app = express()
const port = 3000

app.get('/recipes', async (req, res) => {
  const data = await getRecipes()
  res.send(data)
})

app.get('/recipes/:id', async (req, res) => {
  const id = req.params.id
  const data = await getRecipesById(id)
  res.send(data)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
