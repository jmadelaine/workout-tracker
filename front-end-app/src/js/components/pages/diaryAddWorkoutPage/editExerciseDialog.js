import React from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import * as exercisesActions from '../../../redux/actions/exercisesActions'

import { FormLabel, Table, TableHead, TableBody, TableRow, TableCell, TextField, IconButton, Dialog, DialogTitle, Button } from '@material-ui/core';
import AddIcon from '@material-ui/icons/Add';
import DeleteIcon from '@material-ui/icons/Delete';
import Select from 'react-select'

class EditExerciseDialog extends React.Component {
    // TODO: I like that we're storing the complete workoutExercise object,
    // but I don't like that due to the exercise selector, we have to
    // store the selectedExercise object which duplicates state
    // Sort this out
    state = {
        workoutExercise: {
            exerciseId: '0',
            sets: [
                {
                    reps: 1,
                    weightInKg: 0
                }
            ]
        },
        dialogTitle: 'Add Exercise',
        dialogSubmitText: 'Add',
        selectedExercise: { value: 0, label: '' }
    }

    componentDidMount = () => {
        // If editing rather than adding new exercise
        if (this.props.workoutExercise) {
            this.setState({
                workoutExercise: this.props.workoutExercise,
                selectedExercise: getSelectedExerciseFromId(this.props.workoutExercise.exerciseId),
                dialogTitle: 'Edit Exercise',
                dialogSubmitText: 'Save'
            })
        }
    }

    getExerciseMenuItems = () => {
        return [{ value: 0, label: '' },
        ...this.props.exercises.map(e => {
            return ({ value: e.id, label: e.name })
        })]
    }

    getSelectedExerciseFromId = (exerciseId) => {
        const selectedExercise = this.getExerciseMenuItems().find(e => e.value === exerciseId)
        return selectedExercise ? selectedExercise : { value: 0, label: '' }
    }

    onSelectedExerciseChange = selectedExercise => {
        const exerciseId = selectedExercise ? selectedExercise.value : 0
        this.setState(prevState => ({
            workoutExercise: {
                exerciseId,
                sets: prevState.workoutExercise.sets
            },
            selectedExercise: this.getExerciseMenuItems().find(e => e.value === exerciseId)
        }))
    }

    onChangeSetReps = (event) => {
        // TODO
        // Find which set is being changed and set its reps to the new value
    }

    onChangeSetWeight = (event) => {
        // TODO
        // Find which set is being chanegd and set its weight to the new value
    }

    onAddSet = (event) => {
        // TODO
        // Add set to end of sets array
    }

    onDeleteSet = (event) => {
        // TODO
        // Find which set is being deleted and remove it from sets array
    }

    render = () => {
        const exerciseMenuItems = this.getExerciseMenuItems()

        return (
            <Dialog open={this.props.open}>
                <DialogTitle>{this.state.dialogTitle}</DialogTitle>
                <FormLabel>Exercise</FormLabel>
                <Select
                    options={exerciseMenuItems}
                    value={this.state.selectedExercise}
                    onChange={this.onSelectedExerciseChange}
                    isClearable
                />
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Set</TableCell>
                            <TableCell>Reps</TableCell>
                            <TableCell>Weight (kg)</TableCell>
                            <TableCell></TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {this.state.workoutExercise.sets.map((s, i) => {
                            return (
                                <TableRow key={i}>
                                    <TableCell>{i + 1}</TableCell>
                                    <TableCell>
                                        <TextField value={s.reps} onChange={this.onChangeSetReps} />
                                    </TableCell>
                                    <TableCell>
                                        <TextField value={s.weightInKg} onChange={this.onChangeSetWeight} />
                                    </TableCell>
                                    <TableCell>
                                        <IconButton onClick={this.onDeleteSet} aria-label="Delete">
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
                <Button variant="contained">{this.state.dialogSubmitText}</Button>
            </Dialog>
        )
    }
}

const mapStateToProps = (state, ownProps) => {
    return {
        exercises: state.exercises.exercises
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        actions: bindActionCreators({
            ...exercisesActions
        }, dispatch)
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(EditExerciseDialog)