import React from 'react';
import IconButtonBase from './IconButtonBase';
import { ICONS } from '../../../constants';

const EditButton = (props) => {
    return (
        <IconButtonBase
            className="icon-button"
            handleClick={props.handleClick}
            icon={ICONS.EDIT} />
    );
};

export default EditButton;