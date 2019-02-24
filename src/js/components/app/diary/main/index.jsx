import React, { useState, Fragment } from 'react'
import { Query } from 'react-apollo'

import { CssBaseline, Fab, IconButton, withStyles } from '@material-ui/core'
import ArrowBackIcon from '@material-ui/icons/ArrowBack'
import AddIcon from '@material-ui/icons/Add'
import MoreVertIcon from '@material-ui/icons/MoreVert'

import TopBar from '../../common/topBar'
import Loading from '../../common/loading'

import { getDateFromDayOffset } from '../../../../utils/dateHelpers'

import DayNavigator from './dayNavigator'
import WorkoutExercise from './workoutExercise'
import QUERIES from '../../../../database/queries'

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
    const { classes, store, showAddToDiaryPage } = props
    const { currentDate } = store
    const [dateShown, setDateShown] = useState(currentDate)

    // cancels query request when date changes
    const abortController = new AbortController()
    const { signal } = abortController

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
                <DayNavigator
                    date={dateShown}
                    showPreviousDay={() => {
                        abortController.abort()
                        setDateShown(getDateFromDayOffset(dateShown, -1))
                    }}
                    showNextDay={() => {
                        abortController.abort()
                        setDateShown(getDateFromDayOffset(dateShown, 1))
                    }}
                />
                <Query
                    query={QUERIES.GET_WORKOUT_EXERCISES_BY_DATE}
                    variables={{ date: dateShown }}
                    context={{
                        fetchOptions: {
                            signal,
                        },
                    }}
                >
                    {({ loading, data, error }) => {
                        if (loading) {
                            return <Loading />
                        }
                        if (error) {
                            return <p>error loading exercises...</p>
                        }
                        if (data.workoutExercisesByDate) {
                            const { workoutExercisesByDate } = data
                            return (
                                <Fragment>
                                    {workoutExercisesByDate.map(ex => (
                                        <WorkoutExercise
                                            key={ex.id}
                                            workoutExercise={ex}
                                            onEdit={id => {
                                                setSampleData(workoutExercisesByDate.filter(ex => ex.id !== id))
                                            }}
                                            onDelete={id => {
                                                setSampleData(workoutExercisesByDate.filter(ex => ex.id !== id))
                                            }}
                                        />
                                    ))}
                                    <div className={classes.fabContainer}>
                                        <Fab
                                            color="primary"
                                            aria-label="Add"
                                            className={classes.fab}
                                            onClick={showAddToDiaryPage}
                                        >
                                            <AddIcon />
                                        </Fab>
                                    </div>
                                </Fragment>
                            )
                        } else {
                            return <p>error loading exercises...</p>
                        }
                    }}
                </Query>
            </main>
        </div>
    )
}

export default withStyles(styles)(DiaryPage)
