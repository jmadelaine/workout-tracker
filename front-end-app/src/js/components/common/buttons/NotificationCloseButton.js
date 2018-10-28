import React from 'react';
import IconButtonBase from './IconButtonBase';
import { ICONS } from '../../../constants';

const NotificationCloseButton = (props) => {
    return (
        <IconButtonBase
            className="icon-button-notification"
            handleClick={props.handleClick}
            icon={ICONS.CLOSE} />
    );
};

export default NotificationCloseButton;