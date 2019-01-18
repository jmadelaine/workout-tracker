import React from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import * as exercisesActions from '../../../redux/actions/exercisesActions'

import { withStyles } from '@material-ui/core/styles'

import {
    Paper,
    MenuItem,
    Typography,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    TextField,
    IconButton,
    Dialog,
    DialogTitle,
    Button,
} from '@material-ui/core'
import AddIcon from '@material-ui/icons/Add'
import DeleteIcon from '@material-ui/icons/Delete'
import InfoIcon from '@material-ui/icons/Info'
import AutoSuggest from 'react-autosuggest'

const styles = theme => ({
    root: {
        height: 250,
        flexGrow: 1,
    },
    container: {
        position: 'relative',
    },
    suggestionsContainerOpen: {
        position: 'absolute',
        zIndex: 1,
        marginTop: theme.spacing.unit,
        left: 0,
        right: 0,
    },
    suggestion: {
        display: 'block',
    },
    suggestionsList: {
        margin: 0,
        padding: 0,
        listStyleType: 'none',
    },
    divider: {
        height: theme.spacing.unit * 2,
    },
})

class EditExerciseDialog extends React.Component {
    state = {
        exerciseName: '',
        sets: [
            {
                reps: 1,
                weightInKg: 0,
            },
        ],
        exerciseSuggestions: [],
        showNewExerciseHint: false,
        dialogTitle: 'Add Exercise',
        dialogSubmitText: 'Add',
    }

    componentDidMount = () => {
        // If editing rather than adding new exercise
        if (this.props.workoutExercise) {
            const { exerciseId, sets } = this.props.workoutExercise
            const exercise = this.props.exercises.find(e => e.id === exerciseId)
            const exerciseName = exercise ? exercise.name : ''
            this.setState({
                exerciseName,
                sets,
                dialogTitle: 'Edit Exercise',
                dialogSubmitText: 'Save',
            })
        }
    }

    renderInputComponent = inputProps => {
        const { classes, inputRef = () => {}, ref, ...other } = inputProps
        return (
            <TextField
                fullWidth
                InputProps={{
                    inputRef: node => {
                        ref(node)
                        inputRef(node)
                    },
                    classes: {
                        input: classes.input,
                    },
                }}
                {...other}
            />
        )
    }

    renderSuggestion = (suggestion, { query, isHighlighted }) => {
        const suggestionText = suggestion.name
        return (
            <MenuItem component="div">
                <div>{suggestionText}</div>
            </MenuItem>
        )
    }

    getValueFromSuggestion = suggestion => {
        return suggestion.name
    }

    getSuggestionsForValue = value => {
        const inputValue = value.trim().toLowerCase()
        const inputLength = inputValue.length
        return inputLength === 0
            ? this.props.exercises
            : this.props.exercises.filter(e =>
                  e.name.toLowerCase().includes(inputValue)
              )
    }

    // TODO: Figure out how to show all suggestions when field is focused and empty
    onSuggestionsFetchRequested = ({ value }) => {
        this.setState({
            exerciseSuggestions: this.getSuggestionsForValue(value),
        })
    }

    onSuggestionsClearRequested = () => {
        this.setState({
            exerciseSuggestions: [],
        })
    }

    onSelectedExerciseChange = event => {
        this.setState({
            exerciseName: event.target.value,
        })
    }

    onChangeSetReps = event => {
        // TODO
        // Find which set is being changed and set its reps to the new value
    }

    onChangeSetWeight = event => {
        // TODO
        // Find which set is being chanegd and set its weight to the new value
    }

    onAddSet = event => {
        // TODO
        // Add set to end of sets array
    }

    onDeleteSet = event => {
        // TODO
        // Find which set is being deleted and remove it from sets array
    }

    onSaveExercise = () => {
        // TODO: check all fields are valid, i.e. this.state.workoutExercise
        // call callback function to add this.state.workoutExercise to workout
        // call callback this.props.onClose
    }

    render = () => {
        const { classes } = this.props
        return (
            <Dialog open={this.props.open}>
                <DialogTitle>{this.state.dialogTitle}</DialogTitle>
                <AutoSuggest
                    renderInputComponent={this.renderInputComponent}
                    suggestions={this.state.exerciseSuggestions}
                    onSuggestionsFetchRequested={
                        this.onSuggestionsFetchRequested
                    }
                    onSuggestionsClearRequested={
                        this.onSuggestionsClearRequested
                    }
                    getSuggestionValue={this.getValueFromSuggestion}
                    renderSuggestion={this.renderSuggestion}
                    inputProps={{
                        classes,
                        placeholder: 'Exercise...',
                        value: this.state.exerciseName,
                        onChange: this.onSelectedExerciseChange,
                    }}
                    theme={{
                        container: classes.container,
                        suggestionsContainerOpen:
                            classes.suggestionsContainerOpen,
                        suggestionsList: classes.suggestionsList,
                        suggestion: classes.suggestion,
                    }}
                    renderSuggestionsContainer={o => (
                        <Paper {...o.containerProps} square>
                            {o.children}
                        </Paper>
                    )}
                />
                <div
                    style={{
                        display: this.state.showNewExerciseHint
                            ? 'block'
                            : 'none',
                    }}
                >
                    <InfoIcon />
                    <Typography variant="caption">
                        You haven't done this exercise before. A new exercise
                        entry will be created so you can track your progress.
                        You can manage exercises in the Exercises section.
                    </Typography>
                </div>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Set</TableCell>
                            <TableCell>Reps</TableCell>
                            <TableCell>Weight (kg)</TableCell>
                            <TableCell />
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {this.state.sets.map((s, i) => {
                            return (
                                <TableRow key={i}>
                                    <TableCell>{i + 1}</TableCell>
                                    <TableCell>
                                        <TextField
                                            value={s.reps}
                                            onChange={this.onChangeSetReps}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <TextField
                                            value={s.weightInKg}
                                            onChange={this.onChangeSetWeight}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <IconButton
                                            onClick={this.onDeleteSet}
                                            aria-label="Delete"
                                        >
                                            <DeleteIcon />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            )
                        })}
                    </TableBody>
                </Table>
                <IconButton onClick={this.onAddSet} aria-label="Add">
                    <AddIcon />
                </IconButton>
                <Button onClick={this.props.onClose}>Cancel</Button>
                <Button variant="contained" onClick={this.onSaveExercise}>
                    {this.state.dialogSubmitText}
                </Button>
            </Dialog>
        )
    }
}

const mapStateToProps = (state, ownProps) => {
    return {
        exercises: state.exercises.exercises,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        actions: bindActionCreators(
            {
                ...exercisesActions,
            },
            dispatch
        ),
    }
}

export default connect(
    mapStateToProps,
    mapDispatchToProps
)(withStyles(styles)(EditExerciseDialog))
