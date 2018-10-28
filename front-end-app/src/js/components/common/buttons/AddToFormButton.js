import React from 'react';
import IconButtonBase from './IconButtonBase';
import { ICONS } from '../../../constants';

const AddToFormButton = (props) => {
    return (
        <IconButtonBase
            className="icon-button-add-to-form"
            handleClick={props.handleClick}
            icon={ICONS.ADD} />
    );
};

export default AddToFormButton;