import React, { Fragment } from "react"
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import * as workoutTemplatesActions from '../../../redux/actions/workoutTemplatesActions'

import { FormLabel, Select, MenuItem, AppBar, Toolbar, IconButton, Typography, Button } from '@material-ui/core'
import MenuIcon from '@material-ui/icons/Menu';

import ExerciseRow from './ExerciseRow'

class DiaryAddWorkoutPage extends React.Component {
    state = {
        workoutTemplate: 0,
        workoutExercises: []
    }

    getWorkoutTemplateMenuItems = () => {
        return this.props.workoutTemplates.map(t => <MenuItem key={t.id} value={t.id}>{t.name}</MenuItem>)
    }

    getExerciseRows = () => {
        const exercises = this.props.exercises
        return this.state.workoutExercises.map((we, i) => {
            const workoutExerciseId = we.exerciseId
            const exercise = exercises.find(e => e.id === workoutExerciseId)
            const workoutExerciseName = exercise === undefined ? '-' : exercise.name
            const workoutExercise = {
                name: workoutExerciseName,
                ...we
            }
            return (
                <ExerciseRow key={i} workoutExercise={workoutExercise} />
            )
        })
    }

    onWorkoutTemplateChange = event => {
        this.setState({
            workoutTemplate: event.target.value,
            workoutExercises: this.props.workoutTemplates.find(t => t.id == event.target.value).exercises
        })
    }

    render = () => {
        const workoutTemplateMenuItems = this.getWorkoutTemplateMenuItems()
        const exerciseRows = this.getExerciseRows()
        return (
            <Fragment>
                <AppBar position="static">
                    <Toolbar>
                        <IconButton aria-label="Menu">
                            <MenuIcon />
                        </IconButton>
                        <Typography variant="h6">
                            Diary - Add Workout
                        </Typography>
                        <Button>Login</Button>
                    </Toolbar>
                </AppBar>

                <div className="page-body">
                    <FormLabel>Template:</FormLabel>
                    <Select
                        value={this.state.workoutTemplate}
                        onChange={this.onWorkoutTemplateChange}
                    >
                        <MenuItem key={0} value={0}><em>custom...</em></MenuItem>,
                {workoutTemplateMenuItems}
                    </Select>
                    {exerciseRows}
                </div>
            </Fragment>
        )
    }
}

const mapStateToProps = (state, ownProps) => {
    return {
        workoutTemplates: state.workoutTemplates.workoutTemplates,
        exercises: state.exercises.exercises
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        actions: bindActionCreators({
            ...workoutTemplatesActions
        }, dispatch)
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(DiaryAddWorkoutPage)