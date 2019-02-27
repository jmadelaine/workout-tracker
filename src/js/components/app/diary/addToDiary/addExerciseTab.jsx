import React, { useState } from 'react'
import { Query } from 'react-apollo'

import { Paper, TextField, withStyles, Grid, IconButton, Typography } from '@material-ui/core'
import SearchIcon from '@material-ui/icons/Search'

import Loading from '../../shared/loadingSection'

import FormSubmitOrCancel from '../../shared/formSubmitOrCancel'
import SelectableExerciseList from '../../shared/selectableExerciseList'
import Error from '../../../shared/error'
import Form from '../../../shared/form'

import { ApolloConsumer } from 'react-apollo'

import QUERIES from '../../../../database/queries'
import { filterExercisesByNameSubstring } from '../../../../utils/util'

const styles = theme => ({
    root: {
        display: 'flex',
        margin: `0`,
        flex: '1 1 auto',
    },
    flexFill: {
        display: 'flex',
        flexFlow: 'column',
        flex: '1 1 auto',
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
    } = props
    const [isSearching, setIsSearching] = useState(false)
    const [canSubmit, setCanSubmit] = useState(false)
    const [shouldQueryRecentEntries, setShouldQueryRecentEntries] = useState(true)
    const [searchTermErrorText, setSearchTermErrorText] = useState('')

    if (searchTerm.length < 1 && searchedExercises.length > 0) {
        setSearchedExercises([])
    }

    return (
        <div className={classes.root}>
            <Grid container className={classes.flexFill}>
                <Grid item xs={12} className={classes.flexContent}>
                    <Paper square>
                        <Form>
                            <TextField
                                fullWidth
                                error={searchTermErrorText.length > 0}
                                label="Exercise"
                                value={searchTerm}
                                onChange={event => {
                                    if (canSubmit) {
                                        setCanSubmit(false)
                                    }
                                    if (searchTermErrorText.length > 0) {
                                        setSearchTermErrorText('')
                                    }
                                    setSearchTerm(event.target.value)
                                }}
                            />
                            <Error isVisible={searchTermErrorText.length > 0} text={searchTermErrorText} />
                            <ApolloConsumer>
                                {client => (
                                    <IconButton
                                        disabled={isSearching || searchTerm.length < 1}
                                        onClick={async () => {
                                            // setIsLoading(true)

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
                                                query: QUERIES.EXERCISES_WITH_NAME_SUBSTRING__ID_NAME,
                                                variables: { nameSubstring: searchTerm },
                                            })
                                            setIsSearching(false)
                                            if (error) {
                                                // TODO: handle error here
                                                console.log('error getting searched exercises')
                                            }
                                            if (data.exercises) {
                                                setSearchedExercises(data.exercises)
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
                                submitDisabled={!canSubmit || isSearching}
                                onSubmit={() => onSelectExercise(searchTerm)}
                                onCancel={() => false}
                            />
                        </Form>
                    </Paper>
                </Grid>
                <Grid item xs={12} className={classes.flexFill}>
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
                        <SelectableExerciseList exercises={userExercises} handleOnClick={onSelectExercise} />
                    ) : searchedExercises.length < 1 ? (
                        <SelectableExerciseList
                            exercises={filterExercisesByNameSubstring(userExercises, searchTerm)}
                            handleOnClick={onSelectExercise}
                        />
                    ) : (
                        <SelectableExerciseList exercises={searchedExercises} handleOnClick={onSelectExercise} />
                    )}
                </Grid>
            </Grid>
        </div>
    )
}

export default withStyles(styles)(AddWorkoutExercise)
