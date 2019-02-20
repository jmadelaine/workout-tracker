import React, { useState } from 'react'

import { CssBaseline, Fab, IconButton, withStyles, Tabs, Tab, Button, Paper } from '@material-ui/core'
import ArrowBackIcon from '@material-ui/icons/ArrowBack'
import AddIcon from '@material-ui/icons/Add'
import MoreVertIcon from '@material-ui/icons/MoreVert'

import TopBar from '../../common/topBar'
import AddWorkoutExerciseTab from './addWorkoutExerciseTab'
import AddWorkoutTab from './addWorkoutTab'

const styles = theme => ({
    root: {
        display: 'flex',
    },
    main: {
        flexGrow: 1,
        maxWidth: '100%',
    },
    topBarSpacer: theme.mixins.toolbar,
    tabIndicator: {
        backgroundColor: theme.palette.primary.main,
    },
    tab: {
        display: 'flex',
        flex: '1 1 auto',
        maxWidth: 'none',
    },
    addButton: {
        width: `calc(100% - ${theme.spacing.unit * 2}px)`,
        margin: `${theme.spacing.unit}px`,
    },
    fab: {
        position: 'fixed',
        left: `calc(50% - ${theme.spacing.unit * 3.5}px)`,
        bottom: `${theme.spacing.unit * 4}px`,
    },
    buttonContainer: {
        position: 'fixed',
    },
})

const AddToDiaryPage = props => {
    const { classes } = props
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
                <Paper>
                    <Tabs
                        classes={{
                            indicator: classes.tabIndicator,
                        }}
                        value={currentTab}
                        onChange={(_, value) => setCurrentTab(value)}
                    >
                        <Tab className={classes.tab} label="Exercise" />
                        <Tab className={classes.tab} label="Workout" />
                    </Tabs>
                    {currentTab === 0 && <AddWorkoutExerciseTab />}
                    {/* {currentTab === 1 && <AddWorkout />} */}
                </Paper>
            </main>
        </div>
    )
}

export default withStyles(styles)(AddToDiaryPage)
