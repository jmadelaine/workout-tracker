import React from 'react';
import Svg from '../../../utils/Svg';

const IconButton = (props) => {
    return (
        <Svg
            className="icon-button"
            onClick={props.onClick}
            src={props.src} />
    );
};

export default IconButton;