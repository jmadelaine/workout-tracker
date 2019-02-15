import React, { useState } from 'react'

import { Paper, MenuItem, TextField, withStyles, Typography, Button, Grid } from '@material-ui/core'

import ExerciseSelect from './exerciseSelect'
import RepsInput from './repsInput'
import WeightInput from './weightInput'
import WorkSetControl from './workSetControl'

const styles = theme => ({
    root: {
        display: 'flex',
    },
})

const AddWorkoutExercise = props => {
    const { classes, store } = props
    const [exercise, setExercise] = useState('')
    const [sets, setSets] = useState([])

    return (
        <div className={classes.root}>
            <Grid container>
                <Grid item xs={12}>
                    <ExerciseSelect
                        exercise={exercise}
                        setExercise={setExercise}
                        exercises={[{ name: 'testExercise' }]}
                    />
                </Grid>
                <Grid item xs={12}>
                    <div>
                        <Button variant="outlined">Add Set</Button>
                    </div>
                </Grid>
                <Grid item xs={12}>
                    <WorkSetControl workSet={{ index: 0, reps: 8, weight: 100 }} />
                    <WorkSetControl workSet={{ index: 1, reps: 8, weight: 90 }} />
                    <WorkSetControl workSet={{ index: 2, reps: 8, weight: 80 }} />
                    <WorkSetControl workSet={{ index: 3, reps: 8, weight: 80 }} />
                    <WorkSetControl workSet={{ index: 4, reps: 8, weight: 80 }} />
                </Grid>
            </Grid>
        </div>
    )
}

export default withStyles(styles)(AddWorkoutExercise)
