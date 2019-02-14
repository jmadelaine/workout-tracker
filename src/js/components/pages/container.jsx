import React, { useState } from 'react'

import { StoreConsumer } from '../../store/index'

import DashboardPage from './dashboard/index'
import DiaryPage from './diary/main/index'
import AddToDiaryPage from './diary/addToDiary/index'
import { Subscription } from 'react-apollo'

const PagesContainer = props => {
    const { page } = props
    const [subPage, setSubPage] = useState('addToDiary')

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

    if (Subscription) return <DashboardPage />
}

export default PagesContainer
