import React from 'react';
import IconButton from './IconButtonBase';

const CancelButton = (props) => {
    return (
        <IconButton
            onClick={props.onClick}
            src="src/img/svg/cancel.svg" />
    );
};

export default CancelButton;