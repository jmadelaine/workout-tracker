import React, { Fragment } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { PAGE_TYPES } from '../../../constants'
import DiaryPage from '../../pages/diaryPage/DiaryPage'
import DashboardPage from '../../pages/dashboardPage/DashboardPage'
import DiaryAddWorkoutPage from '../../pages/diaryAddWorkoutPage/DiaryAddWorkoutPage'
import DiaryEditWorkoutPage from '../../pages/diaryEditWorkoutPage/DiaryEditWorkoutPage'
import * as dateTimeActions from '../../../redux/actions/dateTimeActions'

class Page extends React.Component {
    componentDidMount = () => {
        this.props.actions.setCurrentDate()
    }

    getPage = () => {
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
        const page = this.getPage()
        return (
            <Fragment>
                {page}
            </Fragment>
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