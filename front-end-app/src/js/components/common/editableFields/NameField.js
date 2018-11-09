import React from 'react'
import NameFieldInput from './EditabconstextFieldEditing' 
import NameFieldLabel from './EditabconstextFieldNotEditing' 

const NameFieldLabel = (props) => {
    return (
        <span
            className="name-field-label"
            onClick={props.onClick}>
            {props.name}
        </span>
    )
}

export default NameFieldLabel