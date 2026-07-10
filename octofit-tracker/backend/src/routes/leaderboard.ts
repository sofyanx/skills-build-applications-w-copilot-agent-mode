import { Router } from 'express'
import LeaderboardEntry from '../models/leaderboard.js'

const router = Router()

router.get('/', async (_request, response, next) => {
  try {
    const leaderboard = await LeaderboardEntry.find().sort({ rank: 1 })

    response.json({ count: leaderboard.length, items: leaderboard })
  } catch (error) {
    next(error)
  }
})

export default router