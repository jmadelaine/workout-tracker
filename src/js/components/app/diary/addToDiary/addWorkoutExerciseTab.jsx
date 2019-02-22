import React, { useState, Fragment } from 'react'

import { Paper, TextField, withStyles, Button, Grid, Divider, IconButton } from '@material-ui/core'
import SearchIcon from '@material-ui/icons/Search'

import Loading from '../../common/loading'

import FormSubmitOrCancel from '../../common/formSubmitOrCancel'
import SelectableExerciseList from '../../common/selectableExerciseList'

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
    const { classes } = props
    const [recentExercises, setRecentExercises] = usetstate([])
    const [searchedExercises, setSearchedExercises] = usetstate([])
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
                    {shouldQueryRecentEntries ? (
                        <Query query={QUERIES.GET_USER_EXERCISES}>
                            {({ loading, data, error }) => {
                                if (loading) {
                                    return <Loading />
                                }
                                if (error) {
                                    // TODO: handle error
                                }
                                if (data.userExercises) {
                                    setRecentExercises(data.userExercises)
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
                        // TODO show filter recent exercises here
                        <p>filtered recent exercises</p>
                    ) : (
                        <SelectableExerciseList exercises={searchedExercises} />
                    )}
                </Grid>
            </Grid>
        </div>
    )
}

export default withStyles(styles)(AddWorkoutExercise)
