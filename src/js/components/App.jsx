import React, { Fragment } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { PAGE_TYPES } from '../constants'
import { getCurrentDateString } from '../utils/util'

import NotificationContainer from './notifications/notificationContainer'
import LoadingPage from './pages/loading'
import Page from './pages/Page'

import * as breadcrumbsActions from '../redux/actions/breadcrumbsActions'
import * as notificationsActions from '../redux/actions/notificationsActions'
import * as exercisesActions from '../redux/actions/exercisesActions'
import * as workoutTemplatesActions from '../redux/actions/workoutTemplatesActions'
import * as diaryEntriesActions from '../redux/actions/diaryEntriesActions'

import { API_REQUESTS, apiHelper } from '../dataAccess/api'

class App extends React.Component {
    componentDidMount = () => {
        this.loadAllExercises()
        this.loadAllWorkoutTemplates()
        this.loadCurrentDiaryEntry()
    }

    loadAllExercises = () => {
        new apiHelper()
            .buildRequest(API_REQUESTS.GET_ALL_EXERCISES)
            .execute()
            .then(response => this.props.actions.setExercises(response.data))
            .catch(error =>
                apiHelper.handleError(error, 'Failed to load exercises')
            )
    }

    loadAllWorkoutTemplates = () => {
        new apiHelper()
            .buildRequest(API_REQUESTS.GET_ALL_WORKOUT_TEMPLATES)
            .execute()
            .then(response =>
                this.props.actions.setWorkoutTemplates(response.data)
            )
            .catch(error =>
                apiHelper.handleError(error, 'Failed to load workout templates')
            )
    }

    loadCurrentDiaryEntry = () => {
        const currentDate = getCurrentDateString()
        new apiHelper()
            .buildRequest(API_REQUESTS.GET_DIARY_ENTRIES)
            .execute(currentDate, currentDate)
            .then(response => this.props.actions.addDiaryEntries(response.data))
            .catch(error =>
                apiHelper.handleError(error, 'Failed to load diary entries')
            )
    }

    getCurrentPageType = () => {
        const crumbs = this.props.breadcrumbs
        return crumbs.length > 0 ? crumbs[crumbs.length - 1] : PAGE_TYPES.DIARY
    }

    render = () => {
        const currentPageType = this.getCurrentPageType()
        console.log(` exercises: ${this.props.exercises}`)
        console.log(` workoutTemplates: ${this.props.workkoutTemplates}`)
        console.log(` diaryEntries: ${this.props.diaryEntries}`)
        return (
            <Fragment>
                <NotificationContainer
                    notifications={this.props.notifications}
                    removeNotification={this.props.actions.removeNotification}
                />
                {this.props.exercises === undefined ||
                this.props.workoutTemplates === undefined ||
                this.props.diaryEntries === undefined ? (
                    <LoadingPage />
                ) : (
                    <Page pageType={currentPageType} />
                )}
            </Fragment>
        )
    }
}

const mapStateToProps = (state, ownProps) => {
    return {
        breadcrumbs: state.breadcrumbs.breadcrumbs,
        notifications: state.notifications.notifications,
        exercises: state.exercises.exercises,
        workoutTemplates: state.workoutTemplates.workoutTemplates,
        diaryEntries: state.diaryEntries.diaryEntries,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        actions: bindActionCreators(
            {
                ...notificationsActions,
                ...breadcrumbsActions,
                ...exercisesActions,
                ...workoutTemplatesActions,
                ...diaryEntriesActions,
            },
            dispatch
        ),
    }
}

export default connect(
    mapStateToProps,
    mapDispatchToProps
)(App)
