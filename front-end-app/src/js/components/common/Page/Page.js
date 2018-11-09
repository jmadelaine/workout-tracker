import React from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import pageTypes from '../../../enums/pageTypes'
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
            (pageType === pageTypes.dashboard) ?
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
            case pageTypes.diary:
                return (
                    <DiaryPage />
                )
            case pageTypes.diaryAddWorkout:
                return (
                    <DiaryAddWorkoutPage />
                )
            case pageTypes.diaryEditWorkout:
                return (
                    <DiaryEditWorkoutPage />
                )
            case pageTypes.dashboard:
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