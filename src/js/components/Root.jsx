import React from 'react'
import { Route, Switch, Redirect } from 'react-router-dom'

import ROUTES from '../routes'

import CredentailsContainer from './credentials/container'

const Root = props => {
    const { store } = props
    const { isUserAuthenticated } = store

    return (
        <Switch>
            <Route
                path="/signin"
                render={() =>
                    isUserAuthenticated ? (
                        <Redirect to={ROUTES.DASHBOARD} />
                    ) : (
                        <CredentailsContainer isUserAuthenticated={isUserAuthenticated} page="signIn" />
                    )
                }
            />
            <Route
                path="/signup"
                render={() =>
                    isUserAuthenticated ? (
                        <Redirect to={ROUTES.DASHBOARD} />
                    ) : (
                        <CredentailsContainer isUserAuthenticated={isUserAuthenticated} page="signUp" />
                    )
                }
            />
            <Route
                path="/resetpassword"
                render={() =>
                    isUserAuthenticated ? (
                        <Redirect to={ROUTES.DASHBOARD} />
                    ) : (
                        <CredentailsContainer isUserAuthenticated={isUserAuthenticated} page="resetPassword" />
                    )
                }
            />
            <Route
                exact
                path="/"
                render={() => (isUserAuthenticated ? <DashboardPage /> : <Redirect to={ROUTES.SIGN_IN} />)}
            />
            <Route
                path="/dashboard"
                render={() => (isUserAuthenticated ? <DashboardPage /> : <Redirect to={ROUTES.SIGN_IN} />)}
            />
        </Switch>
    )
}

export default Root
