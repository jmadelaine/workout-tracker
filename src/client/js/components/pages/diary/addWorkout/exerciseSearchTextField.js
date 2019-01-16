import React, { Component } from 'react'
import { connect } from 'react-redux'
import { withStyles } from '@material-ui/core/styles'
import { Paper, MenuItem, Typography, TextField } from '@material-ui/core'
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

class ExerciseSearchTextField extends Component {
    state = {
        currentExercise: {},
        exerciseSuggestions: [],
    }

    // props: exercises, currentExerciseId

    componentDidMount = () => {
        if (this.props.currentExerciseId) {
            const exercise = this.props.exercises.find(e => e.id === exerciseId)
            const exerciseName = exercise ? exercise.name : ''
            this.setState({
                exerciseName,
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

    render = () => {
        const { classes } = this.props
        return (
            <AutoSuggest
                renderInputComponent={this.renderInputComponent}
                suggestions={this.state.exerciseSuggestions}
                onSuggestionsFetchRequested={this.onSuggestionsFetchRequested}
                onSuggestionsClearRequested={this.onSuggestionsClearRequested}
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
                    suggestionsContainerOpen: classes.suggestionsContainerOpen,
                    suggestionsList: classes.suggestionsList,
                    suggestion: classes.suggestion,
                }}
                renderSuggestionsContainer={o => (
                    <Paper {...o.containerProps} square>
                        {o.children}
                    </Paper>
                )}
            />
        )
    }
}

export default connect(
    mapStateToProps,
    mapDispatchToProps
)(withStyles(styles)(EditExerciseDialog))
