import React, { useState } from 'react'
import { Query } from 'react-apollo'

import { Paper, withStyles, Grid, Button, TextField } from '@material-ui/core'

import PageBase from '../shared/pageBase'
import Loading from '../shared/loadingSection'
import ExerciseListItems from '../shared/exerciseListItems'
import Error from '../../shared/error'
import Form from '../../shared/form'
import WorkSetsTable from '../addSets/workSetsTable'

import { ApolloConsumer } from 'react-apollo'

import QUERIES from '../../../database/queries'

const styles = theme => ({
    tabIndicator: {
        backgroundColor: theme.palette.primary.main,
    },
    tab: {
        display: 'flex',
        flex: '1 1 auto',
        maxWidth: 'none',
    },
    root: {
        display: 'flex',
        margin: `0`,
        flex: '1 1 auto',
    },
    flexFill: {
        display: 'flex',
        flexFlow: 'column',
        flex: '1 0 auto',
    },
    flexContent: {
        display: 'flex',
        flexFlow: 'column',
        flex: '0 0 auto',
    },
    listFlexContainer: {
        display: 'flex',
        flexFlow: 'column',
        flex: '1 0 0',
    },
    list: {
        overflow: 'auto',
    },
    listHeader: {
        background: theme.palette.background.paper,
    },
    formPaper: {
        padding: `${theme.spacing.unit * 2}px`,
    },
    search: {
        display: 'flex',
        flex: '1 0 auto',
    },
    form: {
        padding: `0 ${theme.spacing.unit * 2}px 0 0`,
    },
    formControl: {
        margin: '0',
    },
    searchButton: {
        display: 'none',
    },
    searchTermErrorContainer: {
        padding: `0 ${theme.spacing.unit}px`,
        display: 'flex',
        flex: '1 0 auto',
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

const AddSetsPage = props => {
    const { classes } = props
    const [workSets, setWorkSets] = useState([])
    const [reps, setReps] = useState('')
    const [weight, setWeight] = useState('')
    const [idOfWorkSetBeingEdited, setIdOfWorkSetBeingEdited] = useState(null)

    return (
        <PageBase heading="Add Sets">
            <div className={classes.root}>
                <Grid container className={classes.flexFill}>
                    <Grid item xs={12} className={classes.listFlexContainer}>
                        <Paper square className={classes.listFlexContainer}>
                            <Grid container>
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
                    <Grid item xs={12} className={classes.listFlexContainer}>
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
        </PageBase>
    )
}

export default withStyles(styles)(AddSetsPage)
