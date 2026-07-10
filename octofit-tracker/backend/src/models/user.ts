import { model, Schema } from 'mongoose'

const userSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    teamId: { type: Schema.Types.ObjectId, ref: 'Team', default: null },
    role: { type: String, default: 'member' },
    totalPoints: { type: Number, default: 0 }
  },
  {
    timestamps: true
  }
)

const User = model('User', userSchema)

export default User