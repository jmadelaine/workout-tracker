import React, { useState, Fragment } from 'react'

import { withStyles, Tabs, Tab, Paper } from '@material-ui/core'
import ArrowBackIcon from '@material-ui/icons/ArrowBack'
import AddIcon from '@material-ui/icons/Add'
import MoreVertIcon from '@material-ui/icons/MoreVert'

import PageBase from '../shared/pageBase'
import AddExerciseTab from '../diary/addToDiary/addExerciseTab'
import AddWorkoutTab from '../diary/addToDiary/addWorkoutTab'

const styles = theme => ({
    tabIndicator: {
        backgroundColor: theme.palette.primary.main,
    },
    tab: {
        display: 'flex',
        flex: '1 1 auto',
        maxWidth: 'none',
    },
})

const AddToDiaryPage = props => {
    const { classes } = props
    const [currentTabIndex, setCurrentTabIndex] = useState(0)
    const [userExercises, setUserExercises] = useState([])
    const [userWorkouts, setUserWorkouts] = useState([])
    const [searchedExercises, setSearchedExercises] = useState([])
    const [searchedWorkouts, setSearchedWorkouts] = useState([])
    const [exerciseSearchTerm, setExerciseSearchTerm] = useState('')
    const [workoutSearchTerm, setWorkoutSearchTerm] = useState('')
    const [selectedExerciseName, setSelectedExerciseName] = useState('')
    const [hasSearched, setHasSearched] = useState(false)

    return (
        <PageBase heading="Diary - Add">
            {selectedExerciseName.length > 0 ? (
                <Fragment>
                    <p>{selectedExerciseName}</p>
                    <button onClick={() => setSelectedExerciseName('')}>CLEAR EXERCISE NAME</button>
                </Fragment>
            ) : (
                <Fragment>
                    <Paper square>
                        <Tabs
                            classes={{
                                indicator: classes.tabIndicator,
                            }}
                            value={currentTabIndex}
                            onChange={(_, value) => setCurrentTabIndex(value)}
                        >
                            <Tab className={classes.tab} label="Exercise" />
                            <Tab className={classes.tab} label="Workout" />
                        </Tabs>
                    </Paper>
                    {currentTabIndex === 0 && (
                        <AddExerciseTab
                            searchTerm={exerciseSearchTerm}
                            setSearchTerm={setExerciseSearchTerm}
                            userExercises={userExercises}
                            setUserExercises={setUserExercises}
                            searchedExercises={searchedExercises}
                            setSearchedExercises={setSearchedExercises}
                            hasSearched={hasSearched}
                            setHasSearched={setHasSearched}
                            onSelectExercise={exerciseName => {
                                setSelectedExerciseName(exerciseName)
                            }}
                        />
                    )}
                    {/* {currentTabIndex === 1 && (
                        <AddWorkoutTab
                            searchTerm={workoutSearchTerm}
                            setSearchTerm={setWorkoutSearchTerm}
                            userWorkouts={userWorkouts}
                            setUserWorkouts={setUserWorkouts}
                            searchedWorkouts={searchedWorkouts}
                            setSearchedWorkouts={setSearchedWorkouts}
                            setSelectedWorkout={setSelectedWorkout}
                        />
                    )} */}
                </Fragment>
            )}
        </PageBase>
    )
}

export default withStyles(styles)(AddToDiaryPage)
