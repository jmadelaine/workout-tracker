import React from 'react';
import IconButtonBase from './IconButtonBase';
import { ICONS } from '../../../constants';

const HeadingBackButton = (props) => {
    return (
        <IconButtonBase
            className="icon-button-heading"
            handleClick={props.handleClick}
            icon={ICONS.BACK} />
    );
};

export default HeadingBackButton;