import React from 'react';

class WorkoutMainPanel extends React.Component {
    state = {};

    getWorkoutsJsx = () => {

        if(!this.props.workouts) {
            return false;
        }
        
        return (
            this.props.workouts.map((w) => (
                <div
                    key={w.id}
                    className="clickable-text"
                    onClick={() => { this.props.openWorkoutInEditor(w.id) }}>
                    {w.name}
                </div>
            ))
        );
    }

    render() {

        const workoutItems = this.getWorkoutsJsx();

        return (
            <div className="main-panel">
            <div className="panel-heading">
                <span className="panel-heading-text">Workouts</span>
            </div>
                <div>
                    {workoutItems}
                </div>
            </div>
        );
    }
}

export default WorkoutMainPanel;