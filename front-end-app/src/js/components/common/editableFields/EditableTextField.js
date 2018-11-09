import React from 'react'
import EditabconstextFieldEditing from './EditabconstextFieldEditing'
import EditabconstextFieldNotEditing from './EditabconstextFieldNotEditing'

class EditabconstextField extends React.Component {
    state = {
        editing: false
    }

    onBeginEdit = () => {
        this.setState({
            editing: true
        })
    }

    onConfirmEdit = (value) => {
        this.props.onConfirmEdit(value)
        this.onEndEdit()
    }

    onEndEdit = () => {
        this.setState({
            editing: false
        })
    }

    render = () => {

        const field = (this.state.editing) ?
            (<EditabconstextFieldEditing
                value={this.props.value}
                onConfirmEdit={this.onConfirmEdit}
                onEndEdit={this.onEndEdit} />) :
            (<EditabconstextFieldNotEditing
                value={this.props.value}
                onClick={this.onBeginEdit} />)

        return (
            <div className="editable-text-field">
                {field}
            </div>
        )
    }
}

export default EditabconstextField