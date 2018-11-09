import React from "react"
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import DiaryWorkout from './DiaryWorkout/DiaryWorkout'
import Pages from '../../../enums/pageTypes'
import * as diaryEntriesActions from '../../../redux/actions/diaryEntriesActions'

class DiaryPage extends React.Component {
    state = {
        currentlyViewedDate: ''
    }

    componentDidMount = () => {
        if (currentlyViewedDate === '') {
            currentlyViewedDate = this.props.dateTime
        }
    }

    handleAddWorkoutClick = () => {
        this.props.handleAddWorkoutClick(Pages.diaryAdd)
    }

    getCurrentlyViewedDiaryEntry = () => {
        // check diary entries in store to see if we already have entry
        const currDate = this.state.currentlyViewedDate
        let matchingEntries = this.props.diaryEntries.filter(d => d.date === currDate)

        // if not, request from back end
        if (matchingEntries.length < 1) {
            this.props.actions.loadDiaryEntries(currDate, currDate)
        }

        matchingEntries = this.props.diaryEntries.filter(d => d.date === currDate)

        // if still not found, throw error!
        if (matchingEntries.length < 1) {
            // throw error here
        }

        return matchingEntries[0]
    }

    // getWorkoutsJsx = () => {
    //     const workouts = this.diaryEntries.workouts
    //     const workoutsJsx = (workouts.length > 0) ?
    //         workouts.map((w) =>
    //             <DiaryWorkout
    //                 key={w.id}
    //                 workout={w} />)
    //         :
    //         false

    //     return workoutsJsx
    // }

    render = () => {
        const currentEntry = this.getCurrentDiaryEntry()

        console.log(currentEntry);

        return (
            <div className="page-body">
                <div
                    className="dary-day-shifter">
                </div>
                {/* {workoutsJsx} */}
                {/* <DiaryAddWorkoutButton
                    handleClick={this.handleAddWorkoutClick} /> */}
            </div>
        )
    }
}

const mapStateToProps = (state, ownProps) => {
    return {
        diaryEntries: state.diaryEntries.diaryEntries,
        dateTime: state.dateTime.dateTime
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