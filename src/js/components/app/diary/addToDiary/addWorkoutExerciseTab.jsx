import React, { useState } from 'react'

import { Paper, MenuItem, TextField, withStyles, Typography, Button, Grid, List, ListItem } from '@material-ui/core'

import ExerciseSelect from './exerciseSelect'
import RepsInput from './repsInput'
import WeightInput from './weightInput'
import WorkSetControl from './workSetControl'
import WorkSetsTable from './workSetsTable'

const styles = theme => ({
    root: {
        display: 'flex',
        margin: `${theme.spacing.unit}px`,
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
                <Grid item xs={6}>
                    <TextField
                        label="Reps"
                        value={8}
                        onChange={() => false}
                        type="number"
                        InputLabelProps={{
                            shrink: true,
                        }}
                        margin="normal"
                    />
                </Grid>
                <Grid item xs={6}>
                    <TextField
                        label="Weight"
                        value={100}
                        onChange={() => false}
                        type="number"
                        InputLabelProps={{
                            shrink: true,
                        }}
                        margin="normal"
                    />
                </Grid>
                <Grid item xs={12}>
                    <WorkSetsTable sets={sets} />
                </Grid>
            </Grid>
        </div>
    )
}

export default withStyles(styles)(AddWorkoutExercise)
