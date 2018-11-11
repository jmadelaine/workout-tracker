import React from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import DayNavigator from './dayNavigator/dayNavigator'
import DiaryWorkout from './DiaryWorkout/DiaryWorkout'
import * as diaryEntriesActions from '../../../redux/actions/diaryEntriesActions'
import { getRelativeDate } from '../../../utils/util'

class DiaryPage extends React.Component {
    state = {
        dateShown: this.props.currentDate
    }

    getDiaryEntryShown = () => {
        // check diary entries in store to see if we already have entry
        const dateShown = this.state.dateShown
        let matchingEntries = this.props.diaryEntries.filter(d => d.date === dateShown)

        // if not, request from back end
        if (matchingEntries.length < 1) {
            this.props.actions.loadDiaryEntries(dateShown, dateShown)
            console.log('had to load from api')
        }

        matchingEntries = this.props.diaryEntries.filter(d => d.date === dateShown)

        // if still not found, throw error!
        if (matchingEntries.length < 1) {
            // throw error here
            // if we do not throw an error, the process will keep sending requests
            // to try and get the date object!
            // or, should we just create the new empty ones here so that
            // there is only one request ??
            // no, because if back end errors, then we will have a blank new entry
            // here, which is different than the back end existing entry.
            // all data comes from the back end.
            // if we can't display this page, unmount this page and display error page instead. 
        }

        return matchingEntries[0]
    }

    decrementDateShown = () => {
        this.setState((prevState) => ({
            dateShown: getRelativeDate(prevState.dateShown, -1)
        }))
    }

    incrementDateShown = () => {
        this.setState((prevState) => ({
            dateShown: getRelativeDate(prevState.dateShown, 1)
        }))
    }

    render = () => {
        const entryShown = this.getDiaryEntryShown()

        return (
            <div className="page-body">
                <DayNavigator
                    text={this.state.dateShown}
                    decrementDay={this.decrementDateShown}
                    incrementDay={this.incrementDateShown} />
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