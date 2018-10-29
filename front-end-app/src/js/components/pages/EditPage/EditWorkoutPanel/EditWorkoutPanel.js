import React from 'react';
import { generateId } from '../../../utils/util.js';
import WorkoutExercisesTable from './WorkoutExercisesTable.js';
import EditableTextField from '../../common/editableFields/EditableTextField';

class WorkoutEditPanel extends React.Component {
    state = {
        workoutName: '',
        workoutExercises: []
    };

    componentDidMount = () => {
        // Create local copy of workout on state so we can edit
        // and choose to save or discard changes before writing to db
        this.setState({
            workoutName: this.props.workout.name,
            workoutExercises: Object.assign(this.props.workout.exercises)
        });
    };

    setName = (name) => {
        this.setState({
            workoutName: name
        });
    };

    addExercise = (exercise, sets, reps) => {
        this.setState((prevState) => ({
            workoutExercises: [...prevState.workoutExercises,
            {
                id: generateId(),
                exercise: exercise,
                sets: sets,
                reps: reps
            }]
        }));
    };

    removeExercise = (id) => {
        this.setState((prevState) => ({
            workoutExercises: prevState.workoutExercises.filter(e => e.id !== id)
        }));
    };

    saveWorkout = () => {
        let editedWorkout = {
            id: this.props.workout.id,
            name: this.state.workoutName,
            exercises: this.state.workoutExercises
        };

        this.props.saveWorkout(editedWorkout);
    }

    render() {
        return (
            <div
                className="edit-panel">
                <div className="panel-heading">
                    <span className="panel-heading-text">Edit Workout</span>
                </div>
                <EditableTextField
                    value={this.state.workoutName}
                    onConfirmEdit={this.setName} />
                <WorkoutExercisesTable
                    exercises={this.props.exercises}
                    workoutExercises={this.state.workoutExercises}
                    addExercise={this.addExercise}
                    removeExercise={this.removeExercise} />
                <button
                    className="button"
                    onClick={this.saveWorkout}>Save</button>
            </div>
        );
    }
}

export default WorkoutEditPanel;