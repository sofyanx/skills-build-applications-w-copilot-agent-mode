import { Router } from 'express'
import Workout from '../models/workout.js'

const router = Router()

router.get('/', async (_request, response, next) => {
  try {
    const workouts = await Workout.find().sort({ category: 1, name: 1 })

    response.json({ count: workouts.length, items: workouts })
  } catch (error) {
    next(error)
  }
})

export default router