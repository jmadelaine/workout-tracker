import React from 'react'

import { Typography, IconButton, Paper } from '@material-ui/core';
import EditIcon from '@material-ui/icons/Edit'

import WorkoutExercise from './workoutExercise'

export default class extends React.Component {
    state = {
    }

    getExercisesDisplay = () => {
        return this.props.workout.exercises.map((e, i) =>
            <WorkoutExercise key={i} exercise={e} />)
    }

    onEdit = () => {
        this.props.onEdit(this.props.workout)
    }

    render = () => {
        const exercises = this.getExercisesDisplay()
        return (
            <Paper>
                <Typography variant="subtitle1">{this.props.workout.name}</Typography>
                <IconButton aria-label="Edit" onClick={this.onEdit}>
                    <EditIcon />
                </IconButton>
                <div>
                    {exercises}
                </div>
            </Paper>
        )
    }
}