import React, { useState } from 'react'
import { Redirect } from 'react-router-dom'
import { Query } from 'react-apollo'

import { StoreConsumer } from '../../store/index'

import ROUTES from '../../routes'
import QUERIES from '../../database/queries'

import DashboardPage from './dashboard/main/index'
import DiaryPage from './diary/main/index'
import AddToDiaryPage from './diary/addToDiary/index'
import Loading from './common/loading'

const AppContainer = props => {
    const { store, page } = props
    const { isUserAuthenticated, setIsUserAuthenticated } = store
    const [isAuthConfirmed, setIsAuthConfirmed] = useState(false)
    const [subPage, setSubPage] = useState('')

    if (!isUserAuthenticated) {
        return <Redirect to={ROUTES.SIGN_IN} />
    }

    if (isUserAuthenticated) {
        return (
            <Query query={QUERIES.IS_USER_AUTHENTICATED} fetchPolicy="no-cache">
                {({ loading, data, error }) => {
                    if (!isAuthConfirmed) {
                        if (loading) {
                            return <Loading />
                        }
                        if (error) {
                            setIsUserAuthenticated(false)
                            return <Redirect to={ROUTES.SIGN_IN} />
                        }
                        if (data.isUserAuthenticated) {
                            setIsAuthConfirmed(true)
                            return <Loading />
                        } else {
                            setIsUserAuthenticated(false)
                            return <Redirect to={ROUTES.SIGN_IN} />
                        }
                    } else {
                        if (subPage === 'addToDiary') {
                            return <AddToDiaryPage showDiaryPage={() => setSubPage('')} />
                        }

                        if (page === 'dashboard') {
                            return (
                                <StoreConsumer>
                                    <DashboardPage />
                                </StoreConsumer>
                            )
                        }

                        if (page === 'diary') {
                            return (
                                <StoreConsumer>
                                    <DiaryPage showAddToDiaryPage={() => setSubPage('addToDiary')} />
                                </StoreConsumer>
                            )
                        }
                        return <DashboardPage />
                    }
                }}
            </Query>
        )
    }
}

export default AppContainer
