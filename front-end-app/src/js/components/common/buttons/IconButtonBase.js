import React from 'react';
import Svg from '../../../utils/Svg';

const IconButtonBase = (props) => {
    return (
        <Svg
            className="icon-button"
            onClick={props.onClick}
            src={props.src} />
    );
};

export default IconButtonBase;