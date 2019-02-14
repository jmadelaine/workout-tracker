import React, { useState } from 'react'

import { CssBaseline, Fab, IconButton, withStyles, Tabs, Tab } from '@material-ui/core'
import ArrowBackIcon from '@material-ui/icons/ArrowBack'
import AddIcon from '@material-ui/icons/Add'
import MoreVertIcon from '@material-ui/icons/MoreVert'

import TopBar from '../../common/topBar'
import AddWorkoutExercise from './addWorkoutExercise'
import AddWorkout from './addWorkout'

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

const AddToDiaryPage = props => {
    const { classes, store } = props
    const [currentTab, setCurrentTab] = useState(0)

    return (
        <div className={classes.root}>
            <CssBaseline />
            <TopBar
                leftButton={
                    <IconButton color="inherit">
                        <ArrowBackIcon />
                    </IconButton>
                }
                heading="Diary - Add Exercise"
            >
                <IconButton color="inherit">
                    <MoreVertIcon />
                </IconButton>
            </TopBar>
            <main className={classes.main}>
                <div className={classes.topBarSpacer} />
                <Tabs value={currentTab} onChange={(_, value) => setCurrentTab(value)}>
                    <Tab label="Exercise" />
                    <Tab label="Workout" />
                </Tabs>
                {currentTab === 0 && <AddWorkoutExercise />}
                {/* {currentTab === 1 && <AddWorkout />} */}
                <div className={classes.fabContainer}>
                    <Fab color="primary" aria-label="Add" className={classes.fab}>
                        <AddIcon />
                    </Fab>
                </div>
            </main>
        </div>
    )
}

export default withStyles(styles)(AddToDiaryPage)
