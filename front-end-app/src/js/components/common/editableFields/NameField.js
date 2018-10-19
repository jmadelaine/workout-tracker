import React from 'react';
import NameFieldInput from './EditableTextFieldEditing'; 
import NameFieldLabel from './EditableTextFieldNotEditing'; 

const NameFieldLabel = (props) => {
    return (
        <span
            className="name-field-label"
            onClick={props.onClick}>
            {props.name}
        </span>
    );
}

export default NameFieldLabel;