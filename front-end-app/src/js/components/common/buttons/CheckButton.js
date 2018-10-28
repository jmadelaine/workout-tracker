import React from 'react';
import IconButtonBase from './IconButtonBase';
import { ICONS } from '../../../constants';

const CheckButton = (props) => {
    return (
        <IconButtonBase
            className="icon-button"
            handleClick={props.handleClick}
            icon={ICONS.CHECK} />
    );
};

export default CheckButton;