import React, { useState } from 'react'

import { StoreConsumer } from '../../store/index'

import DashboardPage from './dashboard/index'
import DiaryPage from './diary/index'

const PagesContainer = props => {
    const { page } = props

    if (page === 'dashboard') {
        return <DashboardPage />
    }

    if (page === 'diary') {
        return (
            <StoreConsumer>
                <DiaryPage />
            </StoreConsumer>
        )
    }

    return <DashboardPage />
}

export default PagesContainer
