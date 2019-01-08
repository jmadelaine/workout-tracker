import React from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import * as exercisesActions from '../../../redux/actions/exercisesActions'

import { FormLabel, Table, TableHead, TableBody, TableRow, TableCell, TextField, IconButton, Select, Dialog, DialogTitle, Button, MenuItem } from '@material-ui/core';

class EditExerciseDialog extends React.Component {
    state = {
        exercise: '0',
        sets: [
            {
                reps: 1,
                weightInKg: 10
            }
        ]
    }

    componentDidMount = () => {
        // TODO: If editing rather than adding new, set state to exercise and sets of current exercise row
    }

    getExerciseMenuItems = () => {
        return this.props.exercises.map(e => <MenuItem key={e.id} value={e.id}>{e.name}</MenuItem>)
    }

    onExerciseChange = event => {
        this.setState({
            exercise: event.target.value,
        })
    }

    onChangeSetreps = (event) => {
        // TODO
        // Find which set is being chanegd and set its reps to the new value
    }

    onChangeSetWeight = (event) => {
        // TODO
        // Find which set is being chanegd and set its weight to the new value
        
    }

    render = () => {
        const exerciseMenuItems = this.getExerciseMenuItems()

        return (
            <Dialog open={this.props.open}>
                <DialogTitle id="simple-dialog-title">Edit Exercise</DialogTitle>
                <FormLabel>Exercise</FormLabel>
                <Select
                    value={this.state.exercise}
                    onChange={this.onExerciseChange}
                >
                    <MenuItem key={0} value={0}><em>exercise...</em></MenuItem>,
                {exerciseMenuItems}
                </Select>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Set</TableCell>
                            <TableCell>Reps</TableCell>
                            <TableCell>Weight (kg)</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {this.state.sets.map((s, i) => {
                            return (
                                <TableRow key={i}>
                                    <TableCell>{i + 1}</TableCell>
                                    <TableCell>
                                        <TextField value={s.reps} onChange={this.onChangeSetReps}/>
                                    </TableCell>
                                    <TableCell>
                                        <TextField value={s.weightInKg} onChange={this.onChangeSetWeight} />
                                    </TableCell>
                                </TableRow>
                            )
                        })}
                    </TableBody>
                </Table>
                <Button onClick={this.props.onClose}>Cancel</Button>
                <Button variant="contained">Save</Button>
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