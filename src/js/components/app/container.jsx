import React, { useState } from 'react'
import { Redirect } from 'react-router-dom'

import { StoreConsumer } from '../../store/index'

import ROUTES from '../../routes'

import DashboardPage from './dashboard/index'
import DiaryPage from './diary/main/index'
import AddToDiaryPage from './diary/addToDiary/index'
import { Query } from 'react-apollo'
import QUERIES from '../../database/queries'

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
                            return <p>Loading...</p>
                        }
                        if (error) {
                            setIsUserAuthenticated(false)
                            return <Redirect to={ROUTES.SIGN_IN} />
                        }
                        if (data.isUserAuthenticated) {
                            setIsAuthConfirmed(true)
                            return <p>Loading...</p>
                        } else {
                            setIsUserAuthenticated(false)
                            return <Redirect to={ROUTES.SIGN_IN} />
                        }
                    } else {
                        if (subPage === 'addToDiary') {
                            return <AddToDiaryPage showDiaryPage={() => setSubPage('')} />
                        }

                        if (page === 'dashboard') {
                            return <DashboardPage />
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
