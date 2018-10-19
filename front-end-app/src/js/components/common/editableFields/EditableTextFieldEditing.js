import React from 'react';
import ConfirmButton from '../buttons/ConfirmButton';
import CancelButton from '../buttons/CancelButton';

class EditableTextFieldEditing extends React.Component {
    state = {
        value: ''
    };

    componentDidMount = () => {
        this.setState({
            value: this.props.value
        });
    }

    onChange = (event) => {
        this.setState({
            value: event.target.value
        });
    };

    onConfirmEdit = () => {
        this.props.onConfirmEdit(this.state.value);
    };

    render() {
        return (
            <div>
                <input
                    className="editable-text-field-input"
                    type="text"
                    value={this.state.value}
                    onChange={this.onChange} />
                <ConfirmButton onClick={this.onConfirmEdit} />
                <CancelButton onClick={this.props.onEndEdit} />
            </div>
        );
    }
}

export default EditableTextFieldEditing;