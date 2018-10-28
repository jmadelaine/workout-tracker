import React from 'react';
import IconButtonBase from './IconButtonBase';
import { ICONS } from '../../../constants';

const HeadingMenuButton = (props) => {
    return (
        <IconButtonBase
            className="icon-button-heading"
            handleClick={props.handleClick}
            icon={ICONS.MENU} />
    );
};

export default HeadingMenuButton;