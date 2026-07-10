import app from './app.js'
import './config/database.js'
import { apiBaseUrl } from './config/environment.js'

const port = Number.parseInt(process.env.PORT ?? '8000', 10)

app.listen(port, () => {
  console.log(`OctoFit backend listening on port ${port}`)
  console.log(`API base URL: ${apiBaseUrl}`)
})