import { Router } from 'express'
import Activity from '../models/activity.js'

const router = Router()

router.get('/', async (_request, response, next) => {
  try {
    const activities = await Activity.find().sort({ completedAt: -1 })

    response.json({ count: activities.length, items: activities })
  } catch (error) {
    next(error)
  }
})

export default router