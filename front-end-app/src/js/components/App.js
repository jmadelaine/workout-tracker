import React, { Fragment } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { PAGE_TYPES } from '../constants'

import NotificationContainer from './notifications/NotificationContainer'
import MainMenu from './common/navigation/MainMenu/MainMenu'
import Page from './common/Page/Page'
import * as breadcrumbsActions from '../redux/actions/breadcrumbsActions'
import * as notificationsActions from '../redux/actions/notificationsActions'
import * as exercisesActions from '../redux/actions/exercisesActions'
import * as workoutTemplatesActions from '../redux/actions/workoutTemplatesActions'
import { API_REQUESTS, apiHelper } from '../dataAccess/api'

class App extends React.Component {
    componentDidMount = () => {
        this.loadAllExercises()
        this.loadAllWorkoutTemplates()
    }

    loadAllExercises = () => {
        apiHelper
            .buildRequest(API_REQUESTS.GET_ALL_EXERCISES)
            .execute()
            .then(response => this.props.actions.setExercises(response.data))
            .catch(error => apiHelper.handleError(error, 'Failed to load exercises'))
    }

    loadAllWorkoutTemplates = () => {
        apiHelper
            .buildRequest(API_REQUESTS.GET_ALL_WORKOUT_TEMPLATES)
            .execute()
            .then(response => this.props.actions.setWorkoutTemplates(response.data))
            .catch(error => apiHelper.handleError(error, 'Failed to load workout templates'))
    }

    getCurrentPageType = () => {
        const crumbs = this.props.breadcrumbs
        return (crumbs.length > 0) ? crumbs[crumbs.length - 1] : PAGE_TYPES.DIARY_ADD_WORKOUT
    }



    render = () => {
        const currentPageType = this.getCurrentPageType()

        return (
            <Fragment>
                    <NotificationContainer
                        notifications={this.props.notifications}
                        removeNotification={this.props.actions.removeNotification} />
                    {/* <MainMenu setPage={this.props.actions.setFirstBreadcrumb} /> */}
                    <Page pageType={currentPageType} />
            </Fragment>
        )
    }
}

const mapStateToProps = (state, ownProps) => {
    return {
        breadcrumbs: state.breadcrumbs.breadcrumbs,
        notifications: state.notifications.notifications
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        actions: bindActionCreators({
            ...notificationsActions,
            ...breadcrumbsActions,
            ...exercisesActions,
            ...workoutTemplatesActions
        }, dispatch)
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(App)