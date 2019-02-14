import React, { useState } from 'react'

import { Paper, MenuItem, TextField, withStyles, Typography } from '@material-ui/core'

import AutoSuggest from 'react-autosuggest'

const styles = theme => ({
    root: {
        display: 'flex',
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

const CustomInput = props => <TextField ref={props.refCallback} />

const AddWorkoutExercise = props => {
    const { classes, store } = props
    const [exerciseSuggestions, setExerciseSuggestions] = useState([])
    const [exercise, setExercise] = useState('')

    return (
        <div className={classes.root}>
            <AutoSuggest
                inputProps={{
                    placeholder: 'Exercise...',
                    value: exercise,
                    onChange: (e, { newValue, method }) => setExercise(newValue),
                }}
                renderInputComponent={inputProps => {
                    const { ref, inputRef = () => {}, ...other } = inputProps
                    return (
                        <div>
                            <TextField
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
                onSuggestionsFetchRequested={value => setExerciseSuggestions([{ name: 'one' }, { name: 'two' }])}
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
        </div>
    )
}

export default withStyles(styles)(AddWorkoutExercise)
