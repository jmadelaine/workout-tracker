import React, { Component } from 'react';
import Util from './../../utils/util';

class CreateWorkoutAddExerciseForm extends React.Component {
    state = {
        name: '',
        sets: '',
        reps: ''
    };

    validateStateValues = () => {
        let valid = true;

        if (!Util.isPositiveInteger(this.state.sets)) {
            console.log("Sets not a valid number");
            valid = false;
        }
        if (!Util.isPositiveInteger(this.state.reps)) {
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

    render() {

        let exerciseOptions;

        if (this.props.exercises) {
            exerciseOptions = this.props.exercises.map((exercise) =>
                <option key={exercise.id}>{exercise.name}</option>
            );
        }

        return (
            <form
                className="add-exercise-form"
                onSubmit={this.handleSubmit}>
                <datalist id="Exercises">
                    {exerciseOptions}
                </datalist>
                <datalist id="Integers">
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                    <option>4</option>
                    <option>5</option>
                    <option>6</option>
                    <option>7</option>
                    <option>8</option>
                    <option>9</option>
                    <option>10</option>
                    <option>11</option>
                    <option>12</option>
                    <option>13</option>
                    <option>14</option>
                    <option>15</option>
                    <option>16</option>
                    <option>17</option>
                    <option>18</option>
                    <option>19</option>
                    <option>20</option>
                </datalist>
                <div
                    className="form-section">
                    <input
                        className="form-input"
                        list="Exercises"
                        id="name"
                        placeholder="Exercise..."
                        value={this.state.name}
                        onChange={this.handleChange} />
                </div>
                <div
                    className="form-section">
                    <input
                        className="form-input"
                        list="Integers"
                        id="sets"
                        placeholder="Sets..."
                        value={this.state.sets}
                        onChange={this.handleChange} />
                </div>
                <div
                    className="form-section">
                    <input
                        className="form-input"
                        list="Integers"
                        id="reps"
                        placeholder="Reps..."
                        value={this.state.reps}
                        onChange={this.handleChange} />
                </div>
                <div
                    className="form-section">
                    <input
                        className="button-medium"
                        type="submit"
                        value="Add" />
                </div>
            </form>
        );
    };
}

export default CreateWorkoutAddExerciseForm;
