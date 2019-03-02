import React, { useState } from 'react'
import { Query } from 'react-apollo'

import {
    Paper,
    withStyles,
    Grid,
    List,
    ListSubheader,
    InputAdornment,
    FormControl,
    Input,
    Button,
    Tabs,
    Tab,
} from '@material-ui/core'
import SearchIcon from '@material-ui/icons/Search'

import PageBase from '../shared/pageBase'
import Loading from '../shared/loadingSection'
import ExerciseListItems from '../shared/exerciseListItems'
import Error from '../../shared/error'
import Form from '../../shared/form'

import { ApolloConsumer } from 'react-apollo'

import QUERIES from '../../../database/queries'
import { filterExercisesByNameSubstring, sortExercises } from '../../../utils/util'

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
})

const AddExercise = props => {
    const { classes, onSelectExercise } = props
    const [currentTabIndex, setCurrentTabIndex] = useState(0)
    const [userExercises, setUserExercises] = useState([])
    const [searchedExercises, setSearchedExercises] = useState([])
    const [searchTerm, setSearchTerm] = useState('')
    const [hasSearched, setHasSearched] = useState(false)
    const [isSearching, setIsSearching] = useState(false)
    const [canSubmit, setCanSubmit] = useState(false)
    const [shouldQueryUserExercises, setShouldQueryUserExercises] = useState(true)
    const [searchTermErrorText, setSearchTermErrorText] = useState('')

    const [filterTerm, setFilterTerm] = useState('')
    const [savedExercises, setSavedExecises] = useState('')
    const [shouldQuerySavedExercises, setShouldQuerySavedExercises] = useState(true)

    if (searchTerm.length < 1) {
        if (searchedExercises.length > 0) {
            setSearchedExercises([])
        }
        if (hasSearched) {
            setHasSearched(false)
        }
    }

    return (
        <PageBase heading="Add Exercises">
            <Paper square>
                <Tabs
                    classes={{
                        indicator: classes.tabIndicator,
                    }}
                    value={currentTabIndex}
                    onChange={(_, value) => setCurrentTabIndex(value)}
                >
                    <Tab className={classes.tab} label="Search" />
                    <Tab className={classes.tab} label="Saved" />
                </Tabs>
            </Paper>
            {currentTabIndex === 0 && (
                <div className={classes.root}>
                    <Grid container className={classes.flexFill}>
                        <Grid item xs={12} className={classes.flexContent}>
                            <Paper square className={classes.formPaper}>
                                <div className={classes.search}>
                                    <Form classes={{ root: classes.form }}>
                                        <FormControl
                                            className={classes.formControl}
                                            error={searchTermErrorText.length > 0}
                                            margin="normal"
                                            required
                                            fullWidth
                                        >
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
                                                    disabled={isSearching}
                                                    onClick={async () => {
                                                        setHasSearched(false)
                                                        if (searchTerm.length < 1) {
                                                            setSearchTermErrorText('Please enter a search term')
                                                            return
                                                        }
                                                        if (!searchTerm.match(/[a-z]/i)) {
                                                            setSearchTermErrorText('Please use letters in your search')
                                                            return
                                                        }
                                                        setIsSearching(true)
                                                        setSearchedExercises([])
                                                        const { data, error } = await client.query({
                                                            query:
                                                                QUERIES.EXERCISES_WITH_IMPLEMENTED_DATA_BY_NAME_SUBSTRING,
                                                            variables: { nameSubstring: searchTerm },
                                                        })
                                                        setIsSearching(false)
                                                        if (error) {
                                                            // TODO: handle error here
                                                            console.log('error getting searched exercises')
                                                        }
                                                        if (data.exercisesWithImplementedData) {
                                                            setSearchedExercises(
                                                                sortExercises(
                                                                    data.exercisesWithImplementedData,
                                                                    searchTerm
                                                                )
                                                            )
                                                            setHasSearched(true)
                                                            setCanSubmit(true)
                                                        }
                                                    }}
                                                />
                                            )}
                                        </ApolloConsumer>
                                    </Form>
                                    {canSubmit ? (
                                        <Button
                                            variant="contained"
                                            color="primary"
                                            disabled={!canSubmit || isSearching}
                                            onClick={() => onSelectExercise(searchTerm)}
                                        >
                                            Add
                                        </Button>
                                    ) : (
                                        <Button
                                            color="primary"
                                            disabled={searchTerm.length < 1 || isSearching}
                                            onClick={() => setSearchTerm('')}
                                        >
                                            Clear
                                        </Button>
                                    )}
                                </div>
                                <div className={classes.searchTermErrorContainer}>
                                    <Error isVisible={searchTermErrorText.length > 0} text={searchTermErrorText} />
                                </div>
                            </Paper>
                        </Grid>
                        <Grid item xs={12} className={classes.listFlexContainer}>
                            <Paper square className={classes.listFlexContainer}>
                                <List
                                    className={classes.list}
                                    dense
                                    subheader={
                                        <ListSubheader component="div" className={classes.listHeader}>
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
                                                    setUserExercises(
                                                        sortExercises(
                                                            data.exercisesWithImplementedDataForUser,
                                                            searchTerm
                                                        )
                                                    )
                                                    setShouldQueryUserExercises(false)
                                                }
                                                return <Loading />
                                            }}
                                        </Query>
                                    ) : hasSearched ? (
                                        <ExerciseListItems
                                            exercises={searchedExercises}
                                            handleOnClick={onSelectExercise}
                                        />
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
            )}
            {currentTabIndex === 1 && (
                <div className={classes.root}>
                    <Grid container className={classes.flexFill}>
                        <Grid item xs={12} className={classes.flexContent}>
                            <Paper square className={classes.formPaper}>
                                <div className={classes.search}>
                                    <Form classes={{ root: classes.form }}>
                                        <FormControl
                                            className={classes.formControl}
                                            error={searchTermErrorText.length > 0}
                                            margin="normal"
                                            required
                                            fullWidth
                                        >
                                            <Input
                                                name="exercise"
                                                type="search"
                                                value={searchTerm}
                                                placeholder="Filter saved exercises"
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
                                    </Form>
                                    <Button
                                        color="primary"
                                        disabled={searchTerm.length < 1 || isSearching}
                                        onClick={() => setSearchTerm('')}
                                    >
                                        Clear
                                    </Button>
                                </div>
                            </Paper>
                        </Grid>
                        <Grid item xs={12} className={classes.listFlexContainer}>
                            <Paper square className={classes.listFlexContainer}>
                                <p>Saved exercises with multi-select checkboxes</p>
                            </Paper>
                        </Grid>
                    </Grid>
                </div>
            )}
        </PageBase>
    )
}

export default withStyles(styles)(AddExercise)
