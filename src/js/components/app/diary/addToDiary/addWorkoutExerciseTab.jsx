import React, { useState, Fragment } from 'react'

import { Paper, TextField, withStyles, Button, Grid, Divider, IconButton } from '@material-ui/core'
import SearchIcon from '@material-ui/icons/Search'

import FormSubmitOrCancel from '../../common/formSubmitOrCancel'
import SelectableExerciseList from '../../common/selectableExerciseList'
import ExerciseSelect from './exerciseSelect'

import { generateId } from '../../../../utils/util'
import { ApolloConsumer } from 'react-apollo'

import QUERIES from '../../../../database/queries'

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
        margin: `0 ${theme.spacing.unit * 2}px 0 0`,
    },
})

const AddWorkoutExercise = props => {
    const { classes, store } = props
    const [canSubmit, setCanSubmit] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [searchTerm, setSearchTerm] = useState('')
    const [exercises, setExercises] = useState([])

    /*
    // TODO:

    // On load, fire query to find all user exercises
    // Show loading spinner in list section while loading
    // Show user exercises ordered by most recent performed

    // If search button is clicked, query is fired to search for all
    // global exercises that contain search term
    // Loading spinner is shown in exercise list section
    // Exercises are returned and list is populated with all matching exercises,
    // where previously performed matching exercises are at the top (and friend exercises too)
    
    A user can now either select from the list, or just press the ADD button to add the current
    // search term as an exercises
    
*/

    return (
        <div className={classes.root}>
            <Grid container>
                <Grid item xs={12}>
                    <Paper square className={classes.paper}>
                        <form>
                            <TextField
                                fullWidth
                                label="Exercise"
                                value={searchTerm}
                                onChange={event => {
                                    setCanSubmit(false)
                                    setSearchTerm(event.target.value)
                                }}
                            />
                            <ApolloConsumer>
                                {client => (
                                    <IconButton
                                        disabled={searchTerm.length < 1 || isLoading}
                                        onClick={async () => {
                                            setIsLoading(true)
                                            const { data, error } = await client.query({
                                                query: QUERIES.GET_EXERCISES_WHERE_NAME_INCLUDES_TEXT,
                                                variables: { text: searchTerm },
                                            })
                                            setIsLoading(false)
                                            if (error) {
                                                // handle error here
                                                setExercises([])
                                            }
                                            if (data.exercises) {
                                                setExercises(data.exercises)
                                                setCanSubmit(true)
                                            }
                                        }}
                                    >
                                        <SearchIcon />
                                    </IconButton>
                                )}
                            </ApolloConsumer>
                            <FormSubmitOrCancel
                                submitText="Add"
                                submitDisabled={!canSubmit || isLoading}
                                onSubmit={() => false}
                                onCancel={() => false}
                            />
                        </form>
                    </Paper>
                </Grid>
                <Grid item xs={12}>
                    <SelectableExerciseList exercises={exercises} />
                </Grid>
            </Grid>
        </div>
    )
}

export default withStyles(styles)(AddWorkoutExercise)
