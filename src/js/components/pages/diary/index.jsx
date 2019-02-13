import React, { useState } from 'react'

import { withStyles } from '@material-ui/core/styles'
import { CssBaseline, Typography } from '@material-ui/core'

import TopBar from '../common/topBar'
import Sidebar from '../common/sidebar'

import { getRelativeDate } from '../../../utils/util'
import DayNavigator from './dayNavigator'
import DiaryWorkout from './diaryWorkout'
import WorkoutExercise from './workoutExercise'

const testData = [
    {
        name: 'Exercise 1',
        sets: [
            {
                reps: 8,
                weight: 60,
            },
            {
                reps: 8,
                weight: 60,
            },
            {
                reps: 8,
                weight: 60,
            },
        ],
    },
    {
        name: 'Exercise 2',
        sets: [
            {
                reps: 8,
                weight: 60,
            },
            {
                reps: 8,
                weight: 60,
            },
            {
                reps: 8,
                weight: 60,
            },
        ],
    },
    {
        name: 'Exercise 3',
        sets: [
            {
                reps: 8,
                weight: 60,
            },
            {
                reps: 8,
                weight: 60,
            },
            {
                reps: 8,
                weight: 60,
            },
        ],
    },
]

const styles = theme => ({
    root: {
        display: 'flex',
    },
    main: {
        flexGrow: 1,
    },
    topBarSpacer: theme.mixins.toolbar,
})

const DiaryPage = props => {
    const { classes, store } = props

    // const [dateShown, setDateShown] = useState(currentDate)
    const [entry, setEntry] = useState(null)

    return (
        <div className={classes.root}>
            <CssBaseline />
            <TopBar heading="Diary" />
            <Sidebar />
            <main className={classes.main}>
                <div className={classes.topBarSpacer} />
                <DayNavigator />
                {testData.map((ex, i) => (
                    <WorkoutExercise key={i} workoutExercise={ex} />
                ))}
            </main>
        </div>
    )
}

export default withStyles(styles)(DiaryPage)
