import React, { Fragment } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import update from 'immutability-helper'

import * as diaryEntriesActions from '../../../../redux/actions/diaryEntriesActions'
import { getRelativeDate } from '../../../../utils/util'
import { API_REQUESTS, apiHelper } from '../../../../dataAccess/api'
import DayNavigator from './dayNavigator/dayNavigator'
import DiaryWorkout from '../diaryWorkout'

import { AppBar, Toolbar, Typography, IconButton } from '@material-ui/core'
import MenuIcon from '@material-ui/icons/Menu'
import CalendarIcon from '@material-ui/icons/CalendarToday'

class DiaryPage extends React.Component {
    state = {
        dateShown: undefined, // the current diary date shown
        entry: undefined, // the diary entry for the above date
        getDiaryEntriesRequest: undefined, // the request to get diary entry
    }

    componentDidMount = () => {
        const dateShown = this.props.currentDate
        this.setState({
            dateShown
        })
        this.sendApiRequest(dateShown)
    }

    sendApiRequest = (dateShown) => {
        console.log('sending api request...')
        this.cancelPreviousGetDiaryEntriesRequest()
        const helper = new apiHelper()
        const getDiaryEntriesRequest = helper.buildRequest(API_REQUESTS.GET_DIARY_ENTRIES)
        getDiaryEntriesRequest.execute(dateShown, dateShown)
            .then(response => {
                this.props.actions.addDiaryEntries(response.data)
                this.setVerboseDiaryEntry()
            })
            .catch(error => helper.handleError(error, 'Failed to load exercises'))

        this.setState({
            getDiaryEntriesRequest
        })
    }

    cancelPreviousGetDiaryEntriesRequest = () => {
        const currentRequest = this.state.getDiaryEntriesRequest
        if (currentRequest !== undefined) {
            currentRequest.cancel()
        }
    }

    decrementDateShown = () => {
        this.changeDateShown(-1)
    }

    incrementDateShown = () => {
        this.changeDateShown(1)
    }

    changeDateShown = (increment) => {
        const nextDateShown = getRelativeDate(this.state.dateShown, increment)

        const entry = this.props.diaryEntries.find(d => d.date === nextDateShown)

        this.setState({
            dateShown: nextDateShown,
            requestInFlightForCurrentDate: false,
            entry: undefined
        })
    }

    setVerboseDiaryEntry = () => {
        const dateShown = this.state.dateShown
        const matchingEntry = this.props.diaryEntries.find(d => d.date === dateShown)

        if (matchingEntry === undefined) return

        const verboseEntry = {
            date: matchingEntry.date,
            workouts: matchingEntry.workouts.map(w => this.getVerboseWorkout(w))
        }

        this.setState({
            entry: verboseEntry
        })
    }

    getVerboseWorkout = (workout) => {
        return {
            exercises: workout.exercises.map(e => this.getVerboseWorkoutExercise(e)),
            ...workout
        }
    }

    getVerboseWorkoutExercise = (workoutExercise) => {
        const exercise = this.props.exercises.find(e => e.id === workoutExercise.exerciseId)
        const name = exercise ? exercise.name : ''
        return {
            name,
            ...workoutExercise
        }
    }

    onEditWorkout = (workoutExercise) => {
        console.log(`You tried to edit the workout: ${workoutExercise.name}`)
    }

    render = () => {
        return (
            <Fragment>
                <AppBar position="static">
                    <Toolbar>
                        <IconButton aria-label="Menu">
                            <MenuIcon />
                        </IconButton>
                        <Typography variant="h6">
                            Diary
                        </Typography>
                        <IconButton>
                            <CalendarIcon />
                        </IconButton>
                    </Toolbar>
                </AppBar>
                {this.state.entry !== undefined ? 'LOADED' : 'LOADING...'}
            </Fragment>
        )
    }
}

const mapStateToProps = (state, ownProps) => {
    return {
        diaryEntries: state.diaryEntries.diaryEntries,
        exercises: state.exercises.exercises,
        workoutTemplates: state.workoutTemplates.workoutTemplates,
        currentDate: state.dateTime.currentDate
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        actions: bindActionCreators({
            ...diaryEntriesActions
        }, dispatch)
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(DiaryPage)