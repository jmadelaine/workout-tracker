import React from 'react';
import EditableTextFieldEditing from './EditableTextFieldEditing';
import EditableTextFieldNotEditing from './EditableTextFieldNotEditing';

class EditableTextField extends React.Component {
    state = {
        editing: false
    };

    onBeginEdit = () => {
        this.setState({
            editing: true
        });
    };

    onConfirmEdit = (value) => {
        this.props.onConfirmEdit(value);
        this.onEndEdit();
    };

    onEndEdit = () => {
        this.setState({
            editing: false
        });
    }

    render() {

        let field = (this.state.editing) ?
            (<EditableTextFieldEditing
                value={this.props.value}
                onConfirmEdit={this.onConfirmEdit}
                onEndEdit={this.onEndEdit} />) :
            (<EditableTextFieldNotEditing
                value={this.props.value}
                onClick={this.onBeginEdit} />);

        return (
            <div className="editable-text-field">
                {field}
            </div>
        );
    }
}

export default EditableTextField;