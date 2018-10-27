import React from "react";
import DiaryWorkout from './DiaryWorkout/DiaryWorkout';
import Pages from '../../../enums/pageTypes';

class DiaryPage extends React.Component {
    handleAddWorkoutClick = () => {
        this.props.handleAddWorkoutClick(Pages.diaryAdd);
    }
    
    getWorkoutsJsx = () => {
        let workouts = this.props.workouts;
        let workoutsJsx = (workouts.length > 0) ?
            workouts.map((w) =>
                <DiaryWorkout
                    key={w.id}
                    workout={w} />)
            :
            false;

        return workoutsJsx;
    };

    render() {
        let workoutsJsx = this.getWorkoutsJsx();

        return (
            <div className="page-body">
                <div
                    className="dary-day-shifter">
                </div>
                {workoutsJsx}
                <DiaryAddWorkoutButton
                    handleClick={this.handleAddWorkoutClick} />
            </div>
        );
    };
}

export default DiaryPage;