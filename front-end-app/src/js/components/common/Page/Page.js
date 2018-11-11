import React from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { PAGE_TYPES } from '../../../constants'
import DiaryPage from '../../pages/diaryPage/DiaryPage'
import DashboardPage from '../../pages/dashboardPage/DashboardPage'
import DiaryAddWorkoutPage from '../../pages/diaryAddWorkoutPage/DiaryAddWorkoutPage'
import DiaryEditWorkoutPage from '../../pages/diaryEditWorkoutPage/DiaryEditWorkoutPage'
import PageHeading from './PageHeading'
import MenuButton from '../buttons/HeadingMenuButton'
import BackButton from '../buttons/HeadingBackButton'
import MoreButton from '../buttons/HeadingMoreButton'
import * as dateTimeActions from '../../../redux/actions/dateTimeActions'

class Page extends React.Component {
    componentDidMount = () => {
        this.props.actions.setCurrentDate()
    }

    getPageHeading = () => {
        const pageType = this.props.pageType

        const leftButton =
            (pageType === PAGE_TYPES.DASHBOARD) ?
                <MenuButton /> :
                <BackButton />

        const rightButton = <MoreButton />

        return (
            <PageHeading
                text={pageType}
                leftButton={leftButton}
                rightButton={rightButton} />
        )
    }

    getPageBody = () => {
        switch (this.props.pageType) {
            case PAGE_TYPES.DIARY:
                return (
                    <DiaryPage />
                )
            case PAGE_TYPES.DIARY_ADD_WORKOUT:
                return (
                    <DiaryAddWorkoutPage />
                )
            case PAGE_TYPES.DIARY_EDIT_WORKOUT:
                return (
                    <DiaryEditWorkoutPage />
                )
            case PAGE_TYPES.DASHBOARD:
            default:
                return (
                    <DashboardPage />
                )
        }
    }

    render = () => {
        const pageHeading = this.getPageHeading()
        const pageBody = this.getPageBody()

        return (
            <div className="page">
                {pageHeading}
                {pageBody}
            </div>
        )
    }
}

const mapStateToProps = (state, ownProps) => {
    return {
        dateTime: state.dateTime.dateTime
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        actions: bindActionCreators({
            ...dateTimeActions
        }, dispatch)
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Page)