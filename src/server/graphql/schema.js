import { gql } from 'apollo-server'
import exercises from '../../../database/data/exercises'
import diaryEntries from '../../../database/data/diaryEntries'

export const typeDefs = gql`
    interface Node {
        id: ID!
    }

    type Exercise implements Node {
        id: ID!
        name: String!
        diaryEntries: [DiaryEntry] # Workouts where this exercise featured
    }

    type Set {
        reps: Int!
        weightInGrams: Int!
    }

    type WorkoutExercise {
        exerciseId: String!
        exercise: Exercise!
        sets: [Set]
    }

    type WorkoutTemplate implements Node {
        id: ID!
        exercises: [WorkoutExercise]
    }

    type Workout implements Node {
        id: ID!
        name: String
        exercises: [WorkoutExercise]
    }

    type DiaryEntry {
        date: ID!
        workouts: [Workout]
    }

    type Query {
        exercise(id: String!): Exercise
        exercises: [Exercise]
        workoutTemplate(id: String!): WorkoutTemplate
        workoutTemplates: [WorkoutTemplate]
        diaryEntry(date: String!): DiaryEntry
    }
`
export const resolvers = {
    Query: {
        exercise: (parent, args) => {
            return exercises.find(e => e.id === args.id)
        },
        exercises: () => {
            return exercises
        },
        diaryEntry: (parent, args) => {
            console.log('here')
            return diaryEntries.find(d => d.date === args.date)
        },
    },
    Exercise: {
        diaryEntries: (parent, args) => {
            const matchingDiaryEntries = diaryEntries.filter(
                d => d.date === '2019-01-11'
            )
            return matchingDiaryEntries
        },
    },
}
