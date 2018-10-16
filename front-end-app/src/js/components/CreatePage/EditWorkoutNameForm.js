import React from 'react';
import Svg from './../../utils/Svg.js';

class EditWorkoutNameForm extends React.Component {
    state = {
        name: '',
        editing: false
    };

    componentDidMount = () => {
        this.setState({
            name: this.props.name
        });
    };

    handleChange = (event) => {
        this.setState({ [event.target.id]: event.target.value });
    };

    handleEditButtonClick = () => {
        this.setState({
            editing: true
        });
    }

    handleNameEditFieldLoseFocus = () => {
        this.setState({
            editing: false
        });

        this.props.changeName(this.state.name);
    }

    render() {
        let nameField = (this.state.editing) ?
            (<input
                className="name-form-input"
                type="text"
                id="name"
                value={this.state.name}
                onChange={this.handleChange}
                onBlur={this.handleNameEditFieldLoseFocus} />) :
            (<span className="name-form-text">{this.state.name}</span>);

        return (
            <div className="name-form">
                {nameField}
                <Svg
                    className="table-row-item-edit-svg"
                    onClick={this.handleEditButtonClick}
                    src="src/img/edit.svg" />
            </div>
        );
    }
}

export default EditWorkoutNameForm;