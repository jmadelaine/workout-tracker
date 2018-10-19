import React from 'react';
import EditButton from '../buttons/EditButton';

const EditableTextFieldNotEditing = (props) => {
    return (
        <div>
            <div
                className="editable-text-field-label"
                onClick={props.onClick}>
                {props.value}
            </div>
            <EditButton onClick={props.onClick} />
        </div>
    );
}

export default EditableTextFieldNotEditing;