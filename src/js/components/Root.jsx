import React, { Fragment } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'

import NotificationContainer from './notifications/notificationContainer'
import CredentialsContainer from './credentials/credentialsContainer'
import LoadingPage from './pages/loading'

import * as notificationsActions from '../redux/actions/notificationsActions'
import * as authActions from '../redux/actions/authActions'

class Root extends React.Component {
    render = () => {
        const { userAuthenticated } = this.props
        return (
            <Fragment>
                <NotificationContainer notifications={this.props.notifications} removeNotification={this.props.actions.removeNotification} />
                {userAuthenticated ? <main>AUTHENTICATED</main> : <CredentialsContainer authenticateUser={this.props.actions.signIn} />}
            </Fragment>
        )
    }
}

const mapStateToProps = (state, ownProps) => {
    console.log(state)
    return {
        notifications: state.notifications.notifications,
        userAuthenticated: state.auth.userAuthenticated,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        actions: bindActionCreators(
            {
                ...notificationsActions,
                ...authActions,
            },
            dispatch
        ),
    }
}

export default connect(
    mapStateToProps,
    mapDispatchToProps
)(Root)
