import React, { useState } from 'react'
import { Query } from 'react-apollo'

import { Paper, TextField, withStyles, Grid, IconButton } from '@material-ui/core'
import SearchIcon from '@material-ui/icons/Search'

import Loading from '../../common/loading'

import FormSubmitOrCancel from '../../common/formSubmitOrCancel'
import SelectableExerciseList from '../../common/selectableExerciseList'

import { ApolloConsumer } from 'react-apollo'

import QUERIES from '../../../../database/queries'
import { filterExercisesByNameSubstring } from '../../../../utils/util'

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
    const { classes } = props
    const [recentExercises, setRecentExercises] = useState([])
    const [searchedExercises, setSearchedExercises] = useState([])
    const [searchTerm, setSearchTerm] = useState('')
    const [isSearching, setIsSearching] = useState(false)
    const [shouldQueryRecentEntries, setShouldQueryRecentEntries] = useState(true)

    /*
    if searchTerm.length < 1 && searchedEntries.length > 0 then SET searchedEntries to empty []
    shouldQueryRecentExercises ? QUERY :
    isSearching ? LOADING :
    searchTerm.length < 1 ? RECENT EXERCISES :
    searchedEntries < 1 ? RECENT EXERCISES FILTERED BY SEARCH TERM :
    SEARCHED ENTRIES
*/

    if (searchTerm.length < 1 && searchedExercises.length > 0) {
        setSearchedExercises([])
    }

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
                                    setSearchTerm(event.target.value)
                                }}
                            />
                            <ApolloConsumer>
                                {client => (
                                    <IconButton
                                        onClick={async () => {
                                            // setIsLoading(true)
                                            const { data, error } = await client.query({
                                                query: QUERIES.GET_EXERCISES_WHERE_NAME_INCLUDES_TEXT,
                                                variables: { text: searchTerm },
                                            })
                                            // setIsLoading(false)
                                            if (error) {
                                                // handle error here
                                                // setExercises([])
                                            }
                                            if (data.exercises) {
                                                // setExercises(data.exercises)
                                                // setCanSubmit(true)
                                            }
                                        }}
                                    >
                                        <SearchIcon />
                                    </IconButton>
                                )}
                            </ApolloConsumer>
                            <FormSubmitOrCancel
                                submitText="Add"
                                // submitDisabled={!canSubmit || isLoading}
                                onSubmit={() => false}
                                onCancel={() => false}
                            />
                        </form>
                    </Paper>
                </Grid>
                <Grid item xs={12}>
                    {shouldQueryRecentEntries ? (
                        <Query query={QUERIES.GET_WORKOUT_EXERCISES_NAMES}>
                            {({ loading, data, error }) => {
                                if (loading) {
                                    return <Loading />
                                }
                                if (error) {
                                    // TODO: handle error
                                    return <p>Error</p>
                                }
                                if (data.workoutExercises) {
                                    setRecentExercises(data.workoutExercises)
                                    setShouldQueryRecentEntries(false)
                                }
                                return <Loading />
                            }}
                        </Query>
                    ) : isSearching ? (
                        <Loading />
                    ) : searchTerm.length < 1 ? (
                        <SelectableExerciseList exercises={recentExercises} />
                    ) : searchedExercises.length < 1 ? (
                        <SelectableExerciseList
                            exercises={filterExercisesByNameSubstring(recentExercises, searchTerm)}
                        />
                    ) : (
                        <SelectableExerciseList exercises={searchedExercises} />
                    )}
                </Grid>
            </Grid>
        </div>
    )
}

export default withStyles(styles)(AddWorkoutExercise)
