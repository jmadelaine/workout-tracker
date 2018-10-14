import React, { Component } from 'react';

class WorkoutExercisesDisplay extends React.Component {
    state = {};

    getWorkoutExercisesJsx = () => {

        let we = this.props.workoutExercises;

        if(we && we.length > 0) {
            return (
                this.props.workoutExercises.map((e) => (
                    <div key={e.id} className="table-row-entry">
                        <div className="table-cell-50">{e.exercise.name}</div>
                        <div className="table-cell-20">{e.sets}</div>
                        <div className="table-cell-20">{e.reps}</div>
                        <div className="table-cell-10">
                            <span className="clickable-text" onClick={() => { this.props.removeExercise(e.id) }}>Remove</span>
                        </div>
                    </div>
                ))
            );
        }

        return false;
    }

    render() {

        const exerciseItems = this.getWorkoutExercisesJsx();
        
        return (
            <div className="workout-table">
                <div className="table-row-heading">
                    <div className="table-cell-50">
                        <span className="table-cell-content">Exercise</span>
                    </div>
                    <div className="table-cell-20">
                        <span className="table-cell-content">Sets</span>
                    </div>
                    <div className="table-cell-20">
                        <span className="table-cell-content">Reps</span>
                    </div>
                    <div className="table-cell-10"></div>
                </div>
                {exerciseItems}
            </div>
        );
    }
}

export default WorkoutExercisesDisplay;