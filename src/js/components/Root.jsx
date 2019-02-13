import React from 'react'
import { Route, Switch, Redirect } from 'react-router-dom'

import ROUTES from '../routes'

import AuthContainer from './auth/container'
import PagesContainer from './pages/container'

const Root = props => {
    const { store } = props
    const { isUserAuthenticated } = store

    return (
        <Switch>
            <Route
                path="/signin"
                render={() => (isUserAuthenticated ? <Redirect to={ROUTES.ROOT} /> : <AuthContainer page="signIn" />)}
            />
            <Route
                path="/signup"
                render={() => (isUserAuthenticated ? <Redirect to={ROUTES.ROOT} /> : <AuthContainer page="signUp" />)}
            />
            <Route
                path="/resetpassword"
                render={() =>
                    isUserAuthenticated ? <Redirect to={ROUTES.ROOT} /> : <AuthContainer page="resetPassword" />
                }
            />
            <Route
                exact
                path="/"
                render={() =>
                    isUserAuthenticated ? <PagesContainer page="diary" /> : <Redirect to={ROUTES.SIGN_IN} />
                }
            />
            <Route
                path="/dashboard"
                render={() =>
                    isUserAuthenticated ? <PagesContainer page="dashboard" /> : <Redirect to={ROUTES.SIGN_IN} />
                }
            />
            <Route
                path="/diary"
                render={() =>
                    isUserAuthenticated ? <PagesContainer page="diary" /> : <Redirect to={ROUTES.SIGN_IN} />
                }
            />
        </Switch>
    )
}

export default Root
