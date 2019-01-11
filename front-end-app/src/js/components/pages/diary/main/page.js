import React from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import * as diaryEntriesActions from '../../../../redux/actions/diaryEntriesActions'
import { getRelativeDate } from '../../../../utils/util'
import { API_REQUESTS, apiHelper } from '../../../../dataAccess/api'
import DayNavigator from './dayNavigator/dayNavigator'
import DiaryWorkout from './DiaryWorkout/DiaryWorkout'

class DiaryPage extends React.Component {
    state = {
        dateShown: this.props.currentDate,
        getDiaryEntriesRequest: undefined
    }

    componentDidMount = () => {
        const dateShown = this.state.dateShown
        if (!this.isDiaryEntryLoadedForDate(dateShown)) {
            this.requestDiaryEntryFromApi(dateShown)
        }
    }

    isDiaryEntryLoadedForDate(dateShown) {
        return this.props.diaryEntries.filter(d => d.date === dateShown).length > 0
    }

    requestDiaryEntryFromApi = (date) => {
        this.cancelPreviousGetDiaryEntriesRequest()
        const helper = new apiHelper()
        const request = helper.buildRequest(API_REQUESTS.GET_DIARY_ENTRIES)
        
        this.setState({
            getDiaryEntriesRequest: request
        })

        request.execute(date, date)
            .then(response => this.props.actions.addDiaryEntries(response.data))
            .catch(error => helper.handleError(error, 'Failed to load exercises'))
    }

    cancelPreviousGetDiaryEntriesRequest = () => {
        let currentRequest = this.state.getDiaryEntriesRequest
        if (currentRequest !== undefined) {
            currentRequest.cancel()
        }
    }

    getCurrentDiaryEntry = () => {
        const dateShown = this.state.dateShown
        let matchingEntries = this.props.diaryEntries.filter(d => d.date === dateShown)

        if (matchingEntries.length > 0) {
            return <div>{matchingEntries[0].toString()}</div>
        }

        return <div>LOADING...</div>
    }

    decrementDateShown = () => {
        this.changeDateShown(-1)
    }

    incrementDateShown = () => {
        this.changeDateShown(1)
    }

    changeDateShown = (increment) => {
        const nextDateShown = getRelativeDate(this.state.dateShown, increment)
        this.setState({
            dateShown: nextDateShown
        })
        if (!this.isDiaryEntryLoadedForDate(nextDateShown)) {
            this.requestDiaryEntryFromApi(nextDateShown)
        }
    }

    render = () => {
        const entryShown = this.getCurrentDiaryEntry()

        return (
            <div className="page-body">
                <DayNavigator
                    text={this.state.dateShown}
                    decrementDay={this.decrementDateShown}
                    incrementDay={this.incrementDateShown} />
                <button onClick={() => console.log('clicked cancel')}>CANCEL</button>
                {entryShown}
            </div>
        )
    }
}

const mapStateToProps = (state, ownProps) => {
    return {
        diaryEntries: state.diaryEntries.diaryEntries,
        currentDate: state.dateTime.currentDate
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        actions: bindActionCreators({
            ...diaryEntriesActions
        }, dispatch)
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(DiaryPage)