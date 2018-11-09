import React from 'react'
import PageHeading from '../common/PageHeading'
import MainPanel from './MainPanel/MainPanel'
import EditWorkoutPanel from './EditWorkoutPanel/EditWorkoutPanel'
import EditExercisePanel from './EditExercisePanel/EditExercisePanel'
import Api from './../../dataAccess/api'
import PanelNavBar from './../common/panels/PanelNavBar'

class CreatePage extends React.Component {
    state = {
        workoutBeingEdited: {},
        panelIndex: -1,
    }

    componentDidMount = () => {
        if (this.getPanels().length > 0) {
            this.setState({
                panelIndex: 0
            })
        }
    }

    getPanels = () => [
        <MainPanel
            workouts={this.props.workouts}
            openWorkoutInEditor={this.openWorkoutInEditor} />,
        <EditWorkoutPanel
            exercises={this.props.exercises}
            workout={this.state.workoutBeingEdited}
            saveWorkout={this.saveWorkout} />,
        <EditExercisePanel />
    ]

    setToPrevPanel = () => {
        if (this.state.panelIndex > 0) {
            this.setState((prevState) => ({
                panelIndex: prevState.panelIndex - 1
            }))
        }
    }

    setToNextPanel = () => {
        const panels = this.getPanels()
        if (this.state.panelIndex < panels.length - 1) {
            this.setState((prevState) => ({
                panelIndex: prevState.panelIndex + 1
            }))
        }
    }

    getCurrentPanel = () => {
        const panels = this.getPanels()
        const panelIndex = this.state.panelIndex
        if (panelIndex < 0 || panelIndex >= panels.length) {
            return false
        }
        return (panels[panelIndex])
    }

    openWorkoutInEditor = (id) => {

        const workoutsThatMatchId = this.props.workouts.filter(w => w.id == id)
        if (workoutsThatMatchId.length < 1) {
            console.log('no workout matches')
            return
        }

        this.setState({
            workoutBeingEdited: workoutsThatMatchId[0],
        })
    }

    saveWorkout = (workout) => {
        Api.saveUserWorkout(workout)
            .then((response) => {
                console.log('workout saved!')
                this.setState({
                    workoutBeingEdited: {}
                })
                // Updates app to get new workouts
                this.props.updateWorkouts()
            })
            .catch((ex) => {
                console.error('Could not save workout - ' + ex.message)
            })
    }

    render = () => {
        const currentPanel = this.getCurrentPanel()

        console.log(this.state.panelIndex)

        return (
            <div className="page">
                <PageHeading pageHeading="Workout Creator" />
                <PanelNavBar
                    onClickPrev={this.setToPrevPanel}
                    onClickNext={this.setToNextPanel} />
                <div className="page-body">
                    {currentPanel}
                </div>
            </div>
        )
    }
}

export default CreatePage