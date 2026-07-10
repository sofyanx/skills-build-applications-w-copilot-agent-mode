import { model, Schema } from 'mongoose'

const leaderboardEntrySchema = new Schema(
  {
    rank: { type: Number, required: true },
    entityType: { type: String, required: true, enum: ['user', 'team'] },
    entityId: { type: Schema.Types.ObjectId, required: true },
    name: { type: String, required: true },
    points: { type: Number, required: true }
  },
  {
    timestamps: true
  }
)

const LeaderboardEntry = model('LeaderboardEntry', leaderboardEntrySchema)

export default LeaderboardEntry