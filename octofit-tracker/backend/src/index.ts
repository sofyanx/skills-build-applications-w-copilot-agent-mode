import app from './app.js'
import './config/database.js'

const port = Number.parseInt(process.env.PORT ?? '8000', 10)

app.listen(port, () => {
  console.log(`OctoFit backend listening on port ${port}`)
})