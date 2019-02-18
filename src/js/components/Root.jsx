import React from 'react'
import { Route, Switch, Redirect } from 'react-router-dom'

import ROUTES from '../routes'

import AuthContainer from './auth/container'
import AppContainer from './app/container'
import { StoreConsumer } from '../store'

const renderAppContainer = (isUserAuthenticated, page) => {
    return isUserAuthenticated ? (
        <StoreConsumer>
            <AppContainer page={page} />
        </StoreConsumer>
    ) : (
        <Redirect to={ROUTES.SIGN_IN} />
    )
}

const renderAuthContainer = (isUserAuthenticated, page) => {
    return isUserAuthenticated ? <Redirect to={ROUTES.ROOT} /> : <AuthContainer page={page} />
}

const Root = props => {
    const { store } = props
    const { isUserAuthenticated } = store

    return (
        <Switch>
            <Route path="/signin" render={() => renderAuthContainer(isUserAuthenticated, 'signIn')} />
            <Route path="/signup" render={() => renderAuthContainer(isUserAuthenticated, 'signUp')} />
            <Route path="/resetpassword" render={() => renderAuthContainer(isUserAuthenticated, 'resetPassword')} />

            {/* page for root path has been changed for dev, should be 'dashboard' in prod */}
            <Route exact path="/" render={() => renderAppContainer(isUserAuthenticated, 'diary')} />
            <Route path="/dashboard" render={() => renderAppContainer(isUserAuthenticated, 'dashboard')} />
            <Route path="/diary" render={() => renderAppContainer(isUserAuthenticated, 'diary')} />
        </Switch>
    )
}

export default Root
