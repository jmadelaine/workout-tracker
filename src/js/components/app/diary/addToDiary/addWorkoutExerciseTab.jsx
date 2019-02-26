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
    const [userExercises, setUserExercises] = useState([])
    const [searchedExercises, setSearchedExercises] = useState([])
    const [searchTerm, setSearchTerm] = useState('')
    const [isSearching, setIsSearching] = useState(false)
    const [shouldQueryRecentEntries, setShouldQueryRecentEntries] = useState(true)

    /*
    if searchTerm.length < 1 && searchedEntries.length > 0 then SET searchedEntries to empty []
    shouldQueryRecentExercises ? QUERY :
    isSearching ? LOADING :
    searchTerm.length < 1 ? USER EXERCISES :
    searchedEntries < 1 ? USER EXERCISES FILTERED BY SEARCH TERM :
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
                                                query: QUERIES.EXERCISES_WITH_NAME_SUBSTRING__ID_NAME,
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
                        <Query query={QUERIES.USER_EXERCISES__ID_NAME}>
                            {({ loading, data, error }) => {
                                if (loading) {
                                    return <Loading />
                                }
                                if (error) {
                                    // TODO: handle error
                                    return <p>Error</p>
                                }
                                if (data.userExercises) {
                                    setUserExercises(data.userExercises)
                                    setShouldQueryRecentEntries(false)
                                }
                                return <Loading />
                            }}
                        </Query>
                    ) : isSearching ? (
                        <Loading />
                    ) : searchTerm.length < 1 ? (
                        <SelectableExerciseList exercises={userExercises} />
                    ) : searchedExercises.length < 1 ? (
                        <SelectableExerciseList exercises={filterExercisesByNameSubstring(userExercises, searchTerm)} />
                    ) : (
                        <SelectableExerciseList exercises={searchedExercises} />
                    )}
                </Grid>
            </Grid>
        </div>
    )
}

export default withStyles(styles)(AddWorkoutExercise)
