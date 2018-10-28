import React from 'react';
import IconButtonBase from './IconButtonBase';
import { ICONS } from '../../../constants';

const CloseButton = (props) => {
    return (
        <IconButtonBase
            className="icon-button"
            handleClick={props.handleClick}
            icon={ICONS.CLOSE} />
    );
};

export default CloseButton;