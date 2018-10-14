import React, { Component } from 'react';
import PageHeading from './../GenericPage/PageHeading.js';
import Panels from './../../enums/pagePanels.js';
import MainPanel from './WorkoutMainPanel.js';
import EditPanel from './WorkoutEditPanel.js';
import Api from './../../dataAccess/api.js';

class CreatePage extends React.Component {
    state = {
        workoutBeingEdited: {},
        panel: Panels.default
    };

    openWorkoutInEditor = (id) => {

        let workoutsThatMatchId = this.props.workouts.filter(w => w.id == id);
        if (workoutsThatMatchId.length < 1) {
            console.log('no workout matches');
            return;
        }

        this.setState({
            workoutBeingEdited: workoutsThatMatchId[0],
            panel: Panels.editor
        });
    }

    saveWorkout = (workout) => {
        Api.saveUserWorkout(workout)
            .then((response) => {
                console.log('workout saved!');
                this.setState({
                    panel: Panels.default,
                    workoutBeingEdited: {}
                });
                // Updates app to get new workouts
                this.props.updateWorkouts();
            })
            .catch((ex) => {
                console.error('Could not save workout - ' + ex.message);
            });
    };

    render() {

        let currentPanel;

        switch (this.state.panel) {
            case Panels.editor:
                currentPanel = (<EditPanel
                    exercises={this.props.exercises}
                    workout={this.state.workoutBeingEdited}
                    saveWorkout={this.saveWorkout} />);
                break;
            case Panels.default:
            default:
                currentPanel = (<MainPanel
                    workouts={this.props.workouts}
                    openWorkoutInEditor={this.openWorkoutInEditor} />);
                break;
        }

        return (
            <div className="page">
                <PageHeading pageHeading="Workout Creator" pageSubHeading="Create workouts here" />
                <div className="page-body">
                    {currentPanel}

                </div>
            </div>
        );
    };
}

export default CreatePage;