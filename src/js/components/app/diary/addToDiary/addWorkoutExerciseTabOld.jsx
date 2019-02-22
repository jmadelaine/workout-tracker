import React, { useState, Fragment } from 'react'

import { Paper, TextField, withStyles, Button, Grid, Divider } from '@material-ui/core'

import ExerciseSelect from './exerciseSelect'
import WorkSetsTable from './workSetsTable'

import { generateId } from '../../../../utils/util'

const styles = theme => ({
    root: {
        display: 'flex',
        margin: `0`,
    },
    paper: {
        display: 'flex',
        flex: '1 1 auto',
    },
    cellTop: {
        padding: `${theme.spacing.unit * 2}px ${theme.spacing.unit * 4}px`,
    },
    cellBottom: {
        padding: `${theme.spacing.unit * 2}px ${theme.spacing.unit * 4}px ${theme.spacing.unit * 4}px`,
    },
    alignRight: {
        textAlign: 'right',
    },
    buttonLeft: {
        margin: `0 ${theme.spacing.unit * 4}px 0 0`,
    },
})

const AddWorkoutExercise = props => {
    const { classes, store } = props
    const [exercise, setExercise] = useState('')
    const [workSets, setWorkSets] = useState([])
    const [reps, setReps] = useState('')
    const [weight, setWeight] = useState('')
    const [idOfWorkSetBeingEdited, setIdOfWorkSetBeingEdited] = useState(null)

    return (
        <div className={classes.root}>
            <Grid container>
                <Grid item xs={12}>
                    <Paper square className={classes.paper}>
                        <Grid container>
                            <Grid item xs={12} className={classes.cellTop}>
                                <ExerciseSelect
                                    exercise={exercise}
                                    setExercise={setExercise}
                                    exercises={[{ name: 'testExercise' }]}
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <Divider />
                            </Grid>
                            <Grid item xs={6} className={classes.cellTop}>
                                <TextField
                                    fullWidth
                                    label="Reps"
                                    value={reps}
                                    onChange={event => setReps(event.target.value)}
                                    type="number"
                                    margin="none"
                                />
                            </Grid>
                            <Grid item xs={6} className={classes.cellTop}>
                                <TextField
                                    fullWidth
                                    label="Weight"
                                    value={weight}
                                    onChange={event => setWeight(event.target.value)}
                                    type="number"
                                    margin="none"
                                />
                            </Grid>
                            <Grid item xs={12} className={classes.cellBottom}>
                                <div className={classes.alignRight}>
                                    {idOfWorkSetBeingEdited ? (
                                        <Fragment>
                                            <Button
                                                color="primary"
                                                className={classes.buttonLeft}
                                                onClick={() => setIdOfWorkSetBeingEdited(null)}
                                            >
                                                Cancel
                                            </Button>
                                            <Button
                                                type="submit"
                                                variant="contained"
                                                color="primary"
                                                onClick={() => {
                                                    const newWorkSets = [...workSets]
                                                    const index = workSets.findIndex(
                                                        s => s.id === idOfWorkSetBeingEdited
                                                    )
                                                    newWorkSets[index] = {
                                                        id: idOfWorkSetBeingEdited,
                                                        reps,
                                                        weight,
                                                    }
                                                    setWorkSets(newWorkSets)
                                                    setIdOfWorkSetBeingEdited(null)
                                                }}
                                            >
                                                Edit Set
                                            </Button>
                                        </Fragment>
                                    ) : (
                                        <Button
                                            variant="contained"
                                            color="primary"
                                            type="submit"
                                            onClick={() =>
                                                setWorkSets([
                                                    ...workSets,
                                                    {
                                                        id: generateId(),
                                                        reps,
                                                        weight,
                                                    },
                                                ])
                                            }
                                        >
                                            Add Set
                                        </Button>
                                    )}
                                </div>
                            </Grid>
                        </Grid>
                    </Paper>
                </Grid>
                <Grid item xs={12}>
                    <WorkSetsTable
                        workSets={workSets}
                        deleteWorkSet={id => setWorkSets(workSets.filter(s => s.id !== id))}
                        editWorkSet={id => {
                            const workSetBeingEdited = workSets.find(s => s.id === id)
                            setIdOfWorkSetBeingEdited(id)
                            setReps(workSetBeingEdited.reps)
                            setWeight(workSetBeingEdited.weight)
                        }}
                        idOfWorkSetBeingEdited={idOfWorkSetBeingEdited}
                    />
                </Grid>
            </Grid>
        </div>
    )
}

export default withStyles(styles)(AddWorkoutExercise)
