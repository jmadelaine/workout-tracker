import React from 'react'
import { Route, Switch, Redirect } from 'react-router-dom'

import { ROUTES } from '../routes'

import AuthContainer from './auth/container'
import AppContainer from './app/container'
import { StoreConsumer } from '../store'

const renderApp = (isUserAuthenticated, route) => {
    return isUserAuthenticated ? (
        <StoreConsumer>
            <AppContainer route={route} />
        </StoreConsumer>
    ) : (
        <Redirect to={ROUTES.SIGN_IN} />
    )
}

const renderAuth = (isUserAuthenticated, route) => {
    return isUserAuthenticated ? (
        <Redirect to={ROUTES.ROOT} />
    ) : (
        <StoreConsumer>
            <AuthContainer route={route} />
        </StoreConsumer>
    )
}

const Root = props => {
    const { store } = props
    const { isUserAuthenticated } = store

    return (
        <Switch>
            <Route path={ROUTES.RESET_PASSWORD} render={() => renderAuth(isUserAuthenticated, ROUTES.RESET_PASSWORD)} />
            <Route path={ROUTES.SIGN_IN} render={() => renderAuth(isUserAuthenticated, ROUTES.SIGN_IN)} />
            <Route path={ROUTES.SIGN_UP} render={() => renderAuth(isUserAuthenticated, ROUTES.SIGN_UP)} />

            {/* page for root path has been changed for dev, should be 'dashboard' in prod */}
            {/* <Route exact path={ROUTES.ROOT} render={() => renderApp(isUserAuthenticated, ROUTES.DASHBOARD)} /> */}
            <Route exact path={ROUTES.ROOT} render={() => renderApp(isUserAuthenticated, ROUTES.DIARY)} />
            <Route path={ROUTES.DASHBOARD} render={() => renderApp(isUserAuthenticated, ROUTES.DASHBOARD)} />
            <Route path={ROUTES.DIARY} render={() => renderApp(isUserAuthenticated, ROUTES.DIARY)} />
        </Switch>
    )
}

export default Root
