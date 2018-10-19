import React from 'react';
import IconButton from './IconButtonBase';

const ConfirmButton = (props) => {
    return (
        <IconButton
            onClick={props.onClick}
            src="src/img/svg/confirm.svg" />
    );
};

export default ConfirmButton;