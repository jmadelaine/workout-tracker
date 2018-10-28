import React from 'react';
import IconButtonBase from './IconButtonBase';
import { ICONS } from '../../../constants';

const HeadingMoreButton = (props) => {
    return (
        <IconButtonBase
            className="icon-button-heading"
            handleClick={props.handleClick}
            icon={ICONS.MORE} />
    );
};

export default HeadingMoreButton;