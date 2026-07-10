import { model, Schema } from 'mongoose'

const workoutSchema = new Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    difficulty: { type: String, required: true, enum: ['beginner', 'intermediate', 'advanced'] },
    durationMinutes: { type: Number, required: true },
    caloriesBurned: { type: Number, required: true },
    description: { type: String, required: true }
  },
  {
    timestamps: true
  }
)

const Workout = model('Workout', workoutSchema)

export default Workout