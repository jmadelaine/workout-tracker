import React, { useState } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { Mutation } from 'react-apollo'
import { Route, Switch, Redirect, withRouter } from 'react-router-dom'

import ROUTES from '../routes'

import SignInPage from './credentials/signIn'
import SignUpPage from './credentials/signUp'
import ForgotPasswordPage from './credentials/forgotPassword'
import ResetPasswordPage from './credentials/resetPassword'

import CredentailsContainer from './credentials/credentialsContainer'

import * as notificationsActions from '../redux/actions/notificationsActions'
import * as authActions from '../redux/actions/authActions'

const Root = props => {
    const { isUserAuthenticated } = props

    return (
        <Switch>
            <Route
                path="/signin"
                render={() =>
                    isUserAuthenticated ? (
                        <Redirect to={ROUTES.DASHBOARD} />
                    ) : (
                        <CredentailsContainer
                            isUserAuthenticated={isUserAuthenticated}
                            page="signIn"
                        />
                    )
                }
            />
            <Route
                path="/signup"
                render={() =>
                    isUserAuthenticated ? (
                        <Redirect to={ROUTES.DASHBOARD} />
                    ) : (
                        <CredentailsContainer
                            isUserAuthenticated={isUserAuthenticated}
                            page="signUp"
                        />
                    )
                }
            />
            <Route
                path="/resetpassword"
                render={() =>
                    isUserAuthenticated ? (
                        <Redirect to={ROUTES.DASHBOARD} />
                    ) : (
                        <CredentailsContainer
                            isUserAuthenticated={isUserAuthenticated}
                            page="resetPassword"
                        />
                    )
                }
            />
            <Route
                exact
                path="/"
                render={() =>
                    isUserAuthenticated ? (
                        <DashboardPage />
                    ) : (
                        <Redirect to={ROUTES.SIGN_IN} />
                    )
                }
            />
            <Route
                path="/dashboard"
                render={() =>
                    isUserAuthenticated ? (
                        <DashboardPage />
                    ) : (
                        <Redirect to={ROUTES.SIGN_IN} />
                    )
                }
            />
        </Switch>
    )
}

const mapStateToProps = (state, ownProps) => {
    return {
        notifications: state.notifications.notifications,
        isUserAuthenticated: state.auth.userAuthenticated,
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

export default withRouter(
    connect(
        mapStateToProps,
        mapDispatchToProps
    )(Root)
)
