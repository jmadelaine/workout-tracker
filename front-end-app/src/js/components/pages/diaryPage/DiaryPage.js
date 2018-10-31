import React from "react";
import DiaryWorkout from './DiaryWorkout/DiaryWorkout';
import Pages from '../../../enums/pageTypes';

class DiaryPage extends React.Component {
    state = {
        currentDateUtc: '',
        dayOffset: ''
    };

    handleAddWorkoutClick = () => {
        this.props.handleAddWorkoutClick(Pages.diaryAdd);
    };

    getCurrentDiaryEntry = () => {
        let matchingEntries = this.props.entries.filter(
            e => e.date === this.state.currentDateUtc);

        let entry = {};
        if(matchingEntries.length > 0) {
            entry = matchingEntries[0];
        }

        return entry;
    };

    // getWorkoutsJsx = () => {
    //     let workouts = this.diaryEntries.workouts;
    //     let workoutsJsx = (workouts.length > 0) ?
    //         workouts.map((w) =>
    //             <DiaryWorkout
    //                 key={w.id}
    //                 workout={w} />)
    //         :
    //         false;

    //     return workoutsJsx;
    // };

    render() {
        let currentEntry = this.getCurrentDiaryEntry();
        // let workoutsJsx = this.getWorkoutsJsx();

        return (
            <div className="page-body">
                <div
                    className="dary-day-shifter">
                </div>
                {/* {workoutsJsx} */}
                {/* <DiaryAddWorkoutButton
                    handleClick={this.handleAddWorkoutClick} /> */}
            </div>
        );
    };
}

export default DiaryPage;