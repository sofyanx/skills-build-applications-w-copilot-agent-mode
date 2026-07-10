import mongoose from 'mongoose'
import Activity from '../models/activity.js'
import LeaderboardEntry from '../models/leaderboard.js'
import Team from '../models/team.js'
import User from '../models/user.js'
import Workout from '../models/workout.js'

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db'

/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
  try {
    await mongoose.connect(connectionString)

    console.log('Connected to octofit_db')
    console.log('Seed the octofit_db database with test data')

    await Promise.all([
      Activity.deleteMany({}),
      LeaderboardEntry.deleteMany({}),
      Team.deleteMany({}),
      User.deleteMany({}),
      Workout.deleteMany({})
    ])

    const teams = await Team.insertMany([
      { name: 'Iron Octopi', motto: 'Strong together, steady under pressure', points: 1240 },
      { name: 'Deep Sea Sprinters', motto: 'Fast laps, calm minds', points: 1135 },
      { name: 'Current Crushers', motto: 'Ride the wave, beat the record', points: 980 }
    ])

    const users = await User.insertMany([
      {
        name: 'Ava Carter',
        email: 'ava.carter@example.com',
        teamId: teams[0]._id,
        role: 'captain',
        totalPoints: 420
      },
      {
        name: 'Noah Bennett',
        email: 'noah.bennett@example.com',
        teamId: teams[0]._id,
        role: 'member',
        totalPoints: 360
      },
      {
        name: 'Mia Rodriguez',
        email: 'mia.rodriguez@example.com',
        teamId: teams[1]._id,
        role: 'captain',
        totalPoints: 390
      },
      {
        name: 'Liam Patel',
        email: 'liam.patel@example.com',
        teamId: teams[2]._id,
        role: 'member',
        totalPoints: 310
      }
    ])

    await Team.updateOne({ _id: teams[0]._id }, { captainId: users[0]._id })
    await Team.updateOne({ _id: teams[1]._id }, { captainId: users[2]._id })
    await Team.updateOne({ _id: teams[2]._id }, { captainId: users[3]._id })

    const workouts = await Workout.insertMany([
      {
        name: 'Dawn Row Intervals',
        category: 'cardio',
        difficulty: 'intermediate',
        durationMinutes: 35,
        caloriesBurned: 310,
        description: 'Interval rowing session with steady-state recovery blocks.'
      },
      {
        name: 'Octo Core Circuit',
        category: 'strength',
        difficulty: 'beginner',
        durationMinutes: 25,
        caloriesBurned: 190,
        description: 'Bodyweight circuit focused on core stability and mobility.'
      },
      {
        name: 'Harbor Hill Sprints',
        category: 'cardio',
        difficulty: 'advanced',
        durationMinutes: 28,
        caloriesBurned: 340,
        description: 'Explosive sprint repeats with incline recovery.'
      }
    ])

    await Activity.insertMany([
      {
        userId: users[0]._id,
        teamId: teams[0]._id,
        type: 'rowing',
        durationMinutes: 35,
        caloriesBurned: 310,
        completedAt: new Date('2026-07-09T07:15:00.000Z')
      },
      {
        userId: users[1]._id,
        teamId: teams[0]._id,
        type: 'strength training',
        durationMinutes: 42,
        caloriesBurned: 280,
        completedAt: new Date('2026-07-09T18:30:00.000Z')
      },
      {
        userId: users[2]._id,
        teamId: teams[1]._id,
        type: 'interval run',
        durationMinutes: 30,
        caloriesBurned: 295,
        completedAt: new Date('2026-07-10T06:45:00.000Z')
      },
      {
        userId: users[3]._id,
        teamId: teams[2]._id,
        type: 'mobility flow',
        durationMinutes: 22,
        caloriesBurned: 145,
        completedAt: new Date('2026-07-10T08:05:00.000Z')
      }
    ])

    await LeaderboardEntry.insertMany([
      {
        rank: 1,
        entityType: 'team',
        entityId: teams[0]._id,
        name: teams[0].name,
        points: 1240
      },
      {
        rank: 2,
        entityType: 'team',
        entityId: teams[1]._id,
        name: teams[1].name,
        points: 1135
      },
      {
        rank: 3,
        entityType: 'user',
        entityId: users[0]._id,
        name: users[0].name,
        points: 420
      },
      {
        rank: 4,
        entityType: 'user',
        entityId: users[2]._id,
        name: users[2].name,
        points: 390
      }
    ])

    console.log(`Seeded ${users.length} users, ${teams.length} teams, ${workouts.length} workouts, 4 activities, and 4 leaderboard entries`)
    console.log('Database seeding complete')
    await mongoose.disconnect()
  } catch (error) {
    console.error('Error seeding database:', error)
    process.exit(1)
  }
}

seedDatabase()
