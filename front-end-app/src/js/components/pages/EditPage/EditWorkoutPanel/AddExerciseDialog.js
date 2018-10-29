import React from 'react';
import { isPositiveInteger } from '../../../utils/util';

class AddExerciseDialog extends React.Component {
    state = {
        name: '',
        sets: '',
        reps: ''
    };

    validateStateValues = () => {
        let valid = true;

        if (!isPositiveInteger(this.state.sets)) {
            console.log("Sets not a valid number");
            valid = false;
        }
        if (!isPositiveInteger(this.state.reps)) {
            console.log("Reps not a valid number");
            valid = false;
        }
        if (this.state.name === '') {
            console.log("No exercise has been entered");
            valid = false;
        }

        return valid;
    }

    handleChange = (event) => {
        this.setState({ [event.target.id]: event.target.value });
    };

    handleSubmit = (event) => {
        event.preventDefault();

        if (!this.validateStateValues()) {
            // Invalid, so return
            return;
        }

        let selectedNameLower = this.state.name.toLowerCase();
        let exercisesMatchingName = this.props.exercises.filter((exercise) => { return exercise.name.toLowerCase() === selectedNameLower });

        if (exercisesMatchingName.length < 1) {
            this.setState({
                popupMessage: 'Please select a valid exercise'
            });
            return;
        }

        let selectedExercise = exercisesMatchingName[0];
        this.props.addExercise(selectedExercise, this.state.sets, this.state.reps);
        this.setState({
            name: '',
            sets: '',
            reps: ''
        });
    };

    getExerciseOptions = () => {
        if (this.props.exercises) {
            let exerciseOptions = this.props.exercises.map((exercise) =>
                <option key={exercise.id}>{exercise.name}</option>
            );
            return exerciseOptions;
        }
        return false;
    }

    render() {

        let exerciseOptions = this.getExerciseOptions();

        return (
            <div className="popup-dialog">
                <datalist id="Exercises">
                    {exerciseOptions}
                </datalist>
                <div className="popup-dialog-field">
                    <input
                        className="popup-dialog-input"
                        list="Exercises"
                        id="name"
                        placeholder="..."
                        value={this.state.name}
                        onChange={this.handleChange} />
                </div>
                <div className="popup-dialog-field">
                    <input
                        className="popup-dialog-input"
                        id="sets"
                        placeholder="1"
                        value={this.state.sets}
                        onChange={this.handleChange} />
                </div>
                <div className="popup-dialog-field">
                    <input
                        className="popup-dialog-input"
                        id="reps"
                        placeholder="1"
                        value={this.state.reps}
                        onChange={this.handleChange} />
                </div>
                <div className="popup-dialog-field">
                    <span
                        className="clickable-text"
                        onClick={this.handleSubmit}>Add</span>
                </div>
                <div className="popup-dialog-field">
                    <span
                        className="clickable-text"
                        onClick={this.props.handleCancel}>Cancel</span>
                </div>
            </div>
        );
    };
}

export default AddExerciseDialog;
