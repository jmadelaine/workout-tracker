import React from 'react';

class WorkoutMainPanel extends React.Component {
    state = {};

    getWorkoutsJsx = () => {
        return (
            this.props.workouts.map((w) =>
                <span key={w.id} className="clickable-text" onClick={() => {this.props.openWorkoutInEditor(w.id)}}>
                    {w.name}
                </span>
            )
        );
    }

    render () {

        const workoutItems = this.getWorkoutsJsx();

        return (
            <div className="main-panel">
                <span>Workouts:</span>
                <div>
                    {workoutItems}
                </div>
            </div>
        );
    }
}

export default WorkoutMainPanel;