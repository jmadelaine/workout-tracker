import React from 'react';
import _ from 'lodash';
import Util from './../../utils/util.js';
import WorkoutExercisesTable from './WorkoutExercisesTable.js';
import EditWorkoutNameForm from './EditWorkoutNameForm.js';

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
            workoutExercises: _.cloneDeep(this.props.workout.exercises)
        });
    };

    changeName = (name) => {
        this.setState({
            workoutName: name
        });
    };

    addExercise = (exercise, sets, reps) => {
        this.setState((prevState) => ({
            workoutExercises: prevState.workoutExercises.concat({
                id: Util.generateId(),
                exercise: exercise,
                sets: sets,
                reps: reps
            })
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
                <EditWorkoutNameForm
                    name={this.props.workout.name}
                    changeName={this.changeName} />
                <WorkoutExercisesTable
                    exercises={this.props.exercises}
                    workoutExercises={this.state.workoutExercises}
                    addExercise={this.addExercise}
                    removeExercise={this.removeExercise} />
                <button
                    className="button-large"
                    onClick={this.saveWorkout}>Save</button>
            </div>
        );
    }
}

export default WorkoutEditPanel;