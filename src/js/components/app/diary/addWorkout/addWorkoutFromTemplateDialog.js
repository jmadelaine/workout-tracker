import React from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import * as exercisesActions from '../../../redux/actions/exercisesActions'

import {
    FormLabel,
    TextField,
    IconButton,
    Dialog,
    DialogTitle,
    Button,
    MenuItem,
} from '@material-ui/core'
import Select from 'react-select'

class AddWorkoutFromTemplateDialog extends React.Component {
    state = {
        workoutTemplate: {
            value: '0',
            label: 'custom',
        },
    }

    getWorkoutTemplateMenuItems = () => {
        return [
            { value: 0, label: 'custom' },
            ...this.props.workoutTemplates.map(wt => {
                return { value: wt.id, label: wt.name }
            }),
        ]
    }

    onWorkoutTemplateSelectedItemChange = selectedOption => {
        const workoutTemplate = selectedOption
            ? selectedOption
            : { value: 0, label: 'custom' }
        this.setState({
            workoutTemplate: workoutTemplate,
        })
    }

    render = () => {
        const workoutTemplateMenuItems = this.getWorkoutTemplateMenuItems()

        return (
            <Dialog open={this.props.open}>
                <DialogTitle>Add Workout From Template</DialogTitle>
                <FormLabel>Select A Workout Template</FormLabel>
                <Select
                    options={workoutTemplateMenuItems}
                    value={this.state.workoutTemplate}
                    onChange={this.onWorkoutTemplateSelectedItemChange}
                />
                <Button onClick={this.props.onClose}>Cancel</Button>
                <Button variant="contained">Confirm</Button>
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
)(AddWorkoutFromTemplateDialog)
