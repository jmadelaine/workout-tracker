import React, { Component } from 'react';
import TableRowAddButton from './TableRowAddButton.js';
import TableRowAddExerciseForm from './TableRowNewExerciseForm.js';
import TableRowExerciseItem from './TableRowExerciseItem.js';

class WorkoutExercisesTable extends React.Component {
    state = {
        editingNewExercise: false
    };

    getWorkoutExercisesJsx = () => {

        let we = this.props.workoutExercises;

        if (we && we.length > 0) {
            return (
                this.props.workoutExercises.map((e) => (
                    <TableRowExerciseItem
                    key={e.id}
                    exercise={e}
                    removeExercise={this.props.removeExercise} />
                ))
            );
        }
        return false;
    }

    setEditingNewExerciseToTrue = () => {
        this.setState({
            editingNewExercise: true
        });
    };

    setEditingNewExerciseToFalse = () => {
        this.setState({
            editingNewExercise: false
        });
    };

    addExercise = (exercise, sets, reps) => {
        this.props.addExercise(exercise, sets, reps);
        this.setState({
            editingNewExercise: false
        });
    }

    render() {
        const exerciseItems = this.getWorkoutExercisesJsx();

        let tableRowAddNew = (this.state.editingNewExercise) ?
            <TableRowAddExerciseForm
                exercises={this.props.exercises}
                onBlur={this.setEditingNewExerciseToFalse}
                addExercise={this.addExercise} /> :
            <TableRowAddButton
                handleClick={this.setEditingNewExerciseToTrue} />;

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
                {tableRowAddNew}
            </div>
        );
    }
}

export default WorkoutExercisesTable;