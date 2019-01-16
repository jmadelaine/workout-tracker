import React, { Fragment } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import * as workoutTemplatesActions from '../../../redux/actions/workoutTemplatesActions'

import {
    Paper,
    Grid,
    AppBar,
    Toolbar,
    IconButton,
    Typography,
    Button,
} from '@material-ui/core'
import MenuIcon from '@material-ui/icons/Menu'
import AddIcon from '@material-ui/icons/Add'

import ExerciseRow from './ExerciseRow'
import EditExerciseDialog from './editExerciseDialog'

const style = {
    button: {
        margin: '0 24px 0 0',
    },
    rightAlign: {
        marginLeft: 'auto',
    },
}

class DiaryAddWorkoutPage extends React.Component {
    state = {
        workoutExercises: [],
        currentExercise: null,
        isEditExerciseDialogVisible: false,
    }

    componentDidMount = () => {
        if (this.props.workoutTemplateId) {
            const workoutTemplate = this.props.workoutTemplates.find(
                wt => wt.id === this.props.workoutTemplateId
            )
            if (workoutTemplate) {
                this.setState({
                    workoutExercises: workoutTemplate.exercises,
                })
            } else {
                // TODO: show error,  could not load workout template
            }
        }
    }

    getExerciseRows = () => {
        const exercises = this.props.exercises
        return this.state.workoutExercises.map((we, i) => {
            const workoutExerciseId = we.exerciseId
            const exercise = exercises.find(e => e.id === workoutExerciseId)
            const workoutExerciseName =
                exercise === undefined ? '-' : exercise.name
            return (
                <ExerciseRow
                    key={i}
                    workoutExerciseName={workoutExerciseName}
                    workoutExercise={we}
                    onEditExercise={this.onEditExercise}
                />
            )
        })
    }

    onAddExercise = () => {
        this.setState({
            currentExercise: null,
        })
        this.openEditExerciseDialog()
    }

    onEditExercise = workoutExercise => {
        this.setState({
            currentExercise: workoutExercise,
        })
        this.openEditExerciseDialog()
    }

    openEditExerciseDialog = () => {
        this.setState({
            isEditExerciseDialogVisible: true,
        })
    }

    closeEditExerciseDialog = () => {
        this.setState({
            isEditExerciseDialogVisible: false,
        })
    }

    render = () => {
        const exerciseRows = this.getExerciseRows()
        return (
            <Fragment>
                <AppBar position="static">
                    <Toolbar>
                        <IconButton aria-label="Menu">
                            <MenuIcon />
                        </IconButton>
                        <Typography variant="h6">
                            Diary - Add Workout
                        </Typography>
                    </Toolbar>
                </AppBar>
                <Paper>
                    <Grid container spacing={24}>
                        <Grid item xs={12} sm={12}>
                            {exerciseRows}
                        </Grid>

                        <Grid item xs={12} sm={12}>
                            <IconButton
                                onClick={this.onAddExercise}
                                aria-label="Add"
                            >
                                <AddIcon />
                            </IconButton>
                        </Grid>
                        <Grid item xs={12} sm={12}>
                            <div style={style.rightAlign}>
                                <Button style={style.button}>Cancel</Button>
                                <Button
                                    style={style.button}
                                    variant="contained"
                                >
                                    Add
                                </Button>
                            </div>
                        </Grid>
                    </Grid>
                </Paper>
                <EditExerciseDialog
                    workoutExercise={this.state.currentExercise}
                    onClose={this.closeEditExerciseDialog}
                    open={this.state.isEditExerciseDialogVisible}
                />
            </Fragment>
        )
    }
}

const mapStateToProps = (state, ownProps) => {
    return {
        workoutTemplates: state.workoutTemplates.workoutTemplates,
        exercises: state.exercises.exercises,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        actions: bindActionCreators(
            {
                ...workoutTemplatesActions,
            },
            dispatch
        ),
    }
}

export default connect(
    mapStateToProps,
    mapDispatchToProps
)(DiaryAddWorkoutPage)
