import React, { useState } from 'react'

import { Paper, MenuItem, TextField, withStyles, Typography } from '@material-ui/core'

import AutoSuggest from 'react-autosuggest'

const styles = theme => ({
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
    input: {
        width: '100%',
        padding: '8px',
    },
})

const ExerciseSelect = props => {
    const { classes, exercise, setExercise, exercises } = props
    const [exerciseSuggestions, setExerciseSuggestions] = useState([])

    return (
        <AutoSuggest
            inputProps={{
                placeholder: 'Exercise...',
                value: exercise,
                onChange: (e, { newValue, method }) => setExercise(newValue),
                classes,
            }}
            renderInputComponent={inputProps => {
                const { classes, ref, inputRef = () => {}, ...other } = inputProps
                return (
                    <div>
                        <TextField
                            label="Exercise"
                            className={classes.input}
                            {...other}
                            InputProps={{
                                inputRef: magicRefStuff => {
                                    ref(magicRefStuff)
                                    inputRef(magicRefStuff)
                                },
                            }}
                        />
                    </div>
                )
            }}
            suggestions={exerciseSuggestions}
            onSuggestionsFetchRequested={({ value }) => {
                const inputValue = value.trim().toLowerCase()
                const inputLength = inputValue.length
                const suggestions =
                    inputLength === 0 ? [] : exercises.filter(e => e.name.toLowerCase().includes(inputValue))
                setExerciseSuggestions(suggestions)
            }}
            onSuggestionsClearRequested={() => setExerciseSuggestions([])}
            getSuggestionValue={s => s.name}
            renderSuggestion={s => (
                <MenuItem component="div">
                    <Typography>{s.name}</Typography>
                </MenuItem>
            )}
            theme={{
                container: classes.container,
                suggestionsContainerOpen: classes.suggestionsContainerOpen,
                suggestionsList: classes.suggestionsList,
                suggestion: classes.suggestion,
            }}
            renderSuggestionsContainer={s => (
                <Paper {...s.containerProps} square>
                    {s.children}
                </Paper>
            )}
        />
    )
}

export default withStyles(styles)(ExerciseSelect)
