import React from "react"
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import * as workoutTemplatesActions from '../../../redux/actions/workoutTemplatesActions'

import { FormLabel, Select, MenuItem } from '@material-ui/core'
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
            const exercise = exercises.find(e => e.id == we.exerciseId)
            const exerciseName = exercise ? exercise.name : '-'
            return (
                <ExerciseRow key={i} name={exerciseName} sets={we.sets} />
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