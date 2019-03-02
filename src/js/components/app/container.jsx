import React, { useState } from 'react'
import { Redirect } from 'react-router-dom'
import { Query } from 'react-apollo'

import { StoreConsumer } from '../../store/index'

import { ROUTES, APP_SUB_ROUTES } from '../../routes'
import QUERIES from '../../database/queries'

import DashboardPage from './pages/dashboard'
import DiaryPage from './pages/diary'
import AddToDiaryPage from './pages/addToDiary'
import AddExercisePage from './pages/addExercise'
import AddSetsPage from './pages/addSets'
import Loading from './shared/loadingSection'

// TODO this container is only rendered once, therefore if user becomes unauthenticated
// during app use, it will not redirect to sign in!!

const showPage = (route, currentPath, setCurrentPath) => {
    return <AddSetsPage showDiaryPage={() => setCurrentPath(ROUTES.DIARY)} />

    if (currentPath === `${ROUTES.DIARY}${APP_SUB_ROUTES.ADD_TO_DIARY}`) {
        return <AddToDiaryPage showDiaryPage={() => setCurrentPath(ROUTES.DIARY)} />
    }

    if (currentPath === ROUTES.DASHBOARD) {
        if (route !== ROUTES.DASHBOARD) {
            return <Redirect to={ROUTES.DASHBOARD} />
        }

        return (
            <StoreConsumer>
                <DashboardPage />
            </StoreConsumer>
        )
    }

    if (currentPath === ROUTES.DIARY) {
        if (route !== ROUTES.DIARY) {
            return <Redirect to={ROUTES.DIARY} />
        }

        return (
            <StoreConsumer>
                <DiaryPage showAddToDiaryPage={() => setCurrentPath(`${ROUTES.DIARY}${APP_SUB_ROUTES.ADD_TO_DIARY}`)} />
            </StoreConsumer>
        )
    }

    console.log('woops')
    return (
        <StoreConsumer>
            <DashboardPage />
        </StoreConsumer>
    )
}

const AppContainer = props => {
    const { store, route } = props
    const { isUserAuthenticated, setIsUserAuthenticated } = store
    const [currentPath, setCurrentPath] = useState(route)
    const [isAuthConfirmed, setIsAuthConfirmed] = useState(true) // TODO: set false for non dev

    if (!isUserAuthenticated) {
        return <Redirect to={ROUTES.SIGN_IN} />
    }

    // if isUserAuthenticated === true and this render is the initial render of this component,
    // we confirm with server whether user is actually authenticated before showing a page
    return (
        <Query query={QUERIES.IS_USER_AUTHENTICATED} fetchPolicy="no-cache">
            {({ loading, data, error }) => {
                if (isAuthConfirmed) {
                    return showPage(route, currentPath, setCurrentPath)
                } else {
                    if (loading) {
                        return <Loading />
                    }
                    if (error) {
                        // TODO: show error message here
                        setIsUserAuthenticated(false)
                        return <Redirect to={ROUTES.SIGN_IN} />
                    }
                    if (data.isUserAuthenticated) {
                        setIsAuthConfirmed(true)
                        return <Loading />
                    }
                    setIsUserAuthenticated(false)
                    return <Redirect to={ROUTES.SIGN_IN} />
                }
            }}
        </Query>
    )
}

export default AppContainer
