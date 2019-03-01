import React, { useState } from 'react'
import { Query } from 'react-apollo'

import { Paper, withStyles, Grid, List, ListSubheader, InputAdornment, FormControl, Input } from '@material-ui/core'
import SearchIcon from '@material-ui/icons/Search'

import Loading from '../../shared/loadingSection'

import FormSubmitOrCancel from '../../shared/formSubmitOrCancel'
import ExerciseListItems from '../../shared/exerciseListItems'
import Error from '../../../shared/error'
import Form from '../../../shared/form'

import { ApolloConsumer } from 'react-apollo'

import QUERIES from '../../../../database/queries'
import { filterExercisesByNameSubstring, sortByProps } from '../../../../utils/util'

const styles = theme => ({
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
    search: {
        padding: `${theme.spacing.unit}px`,
        margin: '0',
    },
    searchButton: {
        display: 'none',
    },
    formPaper: {
        padding: `${theme.spacing.unit}px`,
    },
})

const AddWorkoutExercise = props => {
    const {
        classes,
        searchTerm,
        setSearchTerm,
        userExercises,
        setUserExercises,
        searchedExercises,
        setSearchedExercises,
        onSelectExercise,
        hasSearched,
        setHasSearched,
    } = props
    const [isSearching, setIsSearching] = useState(false)
    const [canSubmit, setCanSubmit] = useState(false)
    const [shouldQueryUserExercises, setShouldQueryUserExercises] = useState(true)
    const [searchTermErrorText, setSearchTermErrorText] = useState('')

    if (searchTerm.length < 1) {
        if (searchedExercises.length > 0) {
            setSearchedExercises([])
        }
        if (hasSearched) {
            setHasSearched(false)
        }
    }

    return (
        <div className={classes.root}>
            <Grid container className={classes.flexFill}>
                <Grid item xs={12} className={classes.flexContent}>
                    <Paper square className={classes.formPaper}>
                        <Form classes={{ root: classes.search }}>
                            <FormControl error={searchTermErrorText.length > 0} margin="normal" required fullWidth>
                                <Input
                                    name="exercise"
                                    type="search"
                                    value={searchTerm}
                                    placeholder="Search for an exercise"
                                    autoComplete="off"
                                    autoFocus
                                    startAdornment={
                                        <InputAdornment position="start">
                                            <SearchIcon color="action" />
                                        </InputAdornment>
                                    }
                                    onChange={event => {
                                        const value = event.target.value
                                        if (canSubmit) {
                                            setCanSubmit(false)
                                        }
                                        if (searchTermErrorText.length > 0) {
                                            setSearchTermErrorText('')
                                        }
                                        setSearchTerm(value)
                                    }}
                                />
                            </FormControl>
                            <ApolloConsumer>
                                {client => (
                                    <button
                                        type="submit"
                                        className={classes.searchButton}
                                        disabled={isSearching || searchTerm.length < 1}
                                        onClick={async () => {
                                            setHasSearched(false)
                                            if (searchTerm.length < 1) {
                                                setSearchTermErrorText('please enter search term')
                                                return
                                            }
                                            if (!searchTerm.match(/[a-z]/i)) {
                                                setSearchTermErrorText('please use letters in your search')
                                                return
                                            }
                                            setIsSearching(true)
                                            setSearchedExercises([])
                                            const { data, error } = await client.query({
                                                query: QUERIES.EXERCISES_WITH_IMPLEMENTED_DATA_BY_NAME_SUBSTRING,
                                                variables: { nameSubstring: searchTerm },
                                            })
                                            setIsSearching(false)
                                            if (error) {
                                                // TODO: handle error here
                                                console.log('error getting searched exercises')
                                            }
                                            if (data.exercisesWithImplementedData) {
                                                setSearchedExercises(sortByProps(data.exercisesWithImplementedData))
                                                setHasSearched(true)
                                                setCanSubmit(true)
                                            }
                                        }}
                                    />
                                )}
                            </ApolloConsumer>

                            <Error isVisible={searchTermErrorText.length > 0} text={searchTermErrorText} />
                        </Form>
                        <FormSubmitOrCancel
                            submitText="Add"
                            submitDisabled={!canSubmit || isSearching}
                            onSubmit={() => onSelectExercise(searchTerm)}
                            onCancel={() => false}
                        />
                    </Paper>
                </Grid>
                <Grid item xs={12} className={classes.flexFill}>
                    <Paper square className={classes.flexFill}>
                        <List
                            className={classes.flexFill}
                            dense
                            subheader={
                                <ListSubheader component="div">
                                    {isSearching ? 'Searching...' : hasSearched ? 'Search Results' : 'History'}
                                </ListSubheader>
                            }
                        >
                            {isSearching ? (
                                <Loading />
                            ) : shouldQueryUserExercises ? (
                                <Query query={QUERIES.EXERCISES_WITH_IMPLEMENTED_DATA_FOR_USER}>
                                    {({ loading, data, error }) => {
                                        if (loading) {
                                            return <Loading />
                                        }
                                        if (error) {
                                            // TODO: handle error
                                            return <p>Error</p>
                                        }
                                        if (data.exercisesWithImplementedDataForUser) {
                                            setUserExercises(sortByProps(data.exercisesWithImplementedDataForUser))
                                            setShouldQueryUserExercises(false)
                                        }
                                        return <Loading />
                                    }}
                                </Query>
                            ) : hasSearched ? (
                                <ExerciseListItems exercises={searchedExercises} handleOnClick={onSelectExercise} />
                            ) : searchTerm.length < 1 ? (
                                <ExerciseListItems exercises={userExercises} handleOnClick={onSelectExercise} />
                            ) : (
                                <ExerciseListItems
                                    exercises={filterExercisesByNameSubstring(userExercises, searchTerm)}
                                    handleOnClick={onSelectExercise}
                                />
                            )}
                        </List>
                    </Paper>
                </Grid>
            </Grid>
        </div>
    )
}

export default withStyles(styles)(AddWorkoutExercise)
