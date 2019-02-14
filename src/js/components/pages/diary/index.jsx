import React, { useState } from 'react'

import { withStyles } from '@material-ui/core/styles'
import { CssBaseline, Fab, IconButton } from '@material-ui/core'
import ArrowBackIcon from '@material-ui/icons/ArrowBack'
import AddIcon from '@material-ui/icons/Add'
import CreateIcon from '@material-ui/icons/Create'
import MoreVertIcon from '@material-ui/icons/MoreVert'

import TopBar from '../common/topBar'

import { getRelativeDate } from '../../../utils/util'
import DayNavigator from './dayNavigator'
import WorkoutExercise from './workoutExercise'

const testData = [
    {
        id: 'e58641a8-01e2-4576-96fb-8251f2f3b51d',
        name: 'Front Squat',
        sets: [
            {
                reps: 5,
                weight: 92.5,
            },
            {
                reps: 5,
                weight: 80,
            },
            {
                reps: 7,
                weight: 72.5,
            },
            {
                reps: 6,
                weight: 72.5,
            },
            {
                reps: 5,
                weight: 72.5,
            },
        ],
    },
    {
        id: 'fe9be904-7f7a-4f9b-8a83-7cdf11433cd0',
        name: 'Bench Press',
        sets: [
            {
                reps: 5,
                weight: 92.5,
            },
            {
                reps: 5,
                weight: 80,
            },
            {
                reps: 5,
                weight: 72.5,
            },
            {
                reps: 5,
                weight: 72.5,
            },
            {
                reps: 5,
                weight: 72.5,
            },
        ],
    },
    {
        id: 'd04e5540-3a65-4c6b-9a8f-645e13c10839',
        name: 'Pull-ups',
        sets: [
            {
                reps: 5,
                weight: 18,
            },
            {
                reps: 5,
                weight: 7.5,
            },
            {
                reps: 5,
                weight: 0,
            },
            {
                reps: 5,
                weight: 0,
            },
            {
                reps: 5,
                weight: 0,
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
        maxWidth: '100%',
    },
    topBarSpacer: theme.mixins.toolbar,
    addButton: {
        width: `calc(100% - ${theme.spacing.unit * 2}px)`,
        margin: `${theme.spacing.unit}px`,
    },
    fab: {
        position: 'fixed',
        left: `calc(50% - ${theme.spacing.unit * 3.5}px)`,
        bottom: `${theme.spacing.unit * 4}px`,
    },
})

const DiaryPage = props => {
    const { classes, store } = props
    const [sampleData, setSampleData] = useState(testData)
    // const [dateShown, setDateShown] = useState(currentDate)
    const [entry, setEntry] = useState(null)

    return (
        <div className={classes.root}>
            <CssBaseline />
            <TopBar
                leftButton={
                    <IconButton color="inherit">
                        <ArrowBackIcon />
                    </IconButton>
                }
                heading="Diary"
            >
                <IconButton color="inherit">
                    <AddIcon />
                </IconButton>
                <IconButton color="inherit">
                    <MoreVertIcon />
                </IconButton>
            </TopBar>
            <main className={classes.main}>
                <div className={classes.topBarSpacer} />
                <DayNavigator />
                {sampleData.map(ex => (
                    <WorkoutExercise
                        key={ex.id}
                        workoutExercise={ex}
                        onEdit={id => {
                            setSampleData(sampleData.filter(ex => ex.id !== id))
                        }}
                        onDelete={id => {
                            setSampleData(sampleData.filter(ex => ex.id !== id))
                        }}
                    />
                ))}
                <div className={classes.fabContainer}>
                    <Fab color="primary" aria-label="Add" className={classes.fab}>
                        <AddIcon />
                    </Fab>
                </div>
            </main>
        </div>
    )
}

export default withStyles(styles)(DiaryPage)
