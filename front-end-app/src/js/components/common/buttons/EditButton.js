import React from 'react';
import IconButton from './IconButtonBase';

const EditButton = (props) => {
    return (
        <IconButton
            onClick={props.onClick}
            src="src/img/svg/edit.svg" />
    );
};

export default EditButton;