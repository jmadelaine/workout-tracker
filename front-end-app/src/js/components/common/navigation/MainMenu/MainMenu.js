import React from 'react'
import DashboardButton from '../../buttons/MenuDashboardButton'
import DiaryButton from '../../buttons/MenuDiaryButton'
import { PAGE_TYPES } from '../../../../constants'

class MainMenu extends React.Component {

    setPageToDashboard = () => {
        this.props.setPage(PAGE_TYPES.DASHBOARD)
    }

    setPageToDiary = () => {
        this.props.setPage(PAGE_TYPES.DIARY)
    }

    render = () => {
        return (
            <div className="main-menu">
                <DashboardButton handleClick={this.setPageToDashboard} />
                <DiaryButton handleClick={this.setPageToDiary} />
            </div>
        )
    }
}

export default MainMenu