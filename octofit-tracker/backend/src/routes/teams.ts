import { Router } from 'express'
import Team from '../models/team.js'

const router = Router()

router.get('/', async (_request, response, next) => {
  try {
    const teams = await Team.find().sort({ points: -1, name: 1 })

    response.json({ count: teams.length, items: teams })
  } catch (error) {
    next(error)
  }
})

export default router