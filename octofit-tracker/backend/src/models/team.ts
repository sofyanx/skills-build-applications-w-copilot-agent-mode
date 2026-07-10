import { model, Schema } from 'mongoose'

const teamSchema = new Schema(
  {
    name: { type: String, required: true, unique: true },
    motto: { type: String, required: true },
    captainId: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    points: { type: Number, default: 0 }
  },
  {
    timestamps: true
  }
)

const Team = model('Team', teamSchema)

export default Team