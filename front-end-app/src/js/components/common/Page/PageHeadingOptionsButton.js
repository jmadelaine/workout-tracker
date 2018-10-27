import React from 'react';
import MenuIconButton from '../buttons/MenuIconButtonBase';

const PageHeadingOptionsButton = (props) => {
    return (
        <div className="page-heading-right-button">
            <MenuIconButton
                onClick={props.handleClick}
                src="src/img/svg/options.svg" />
        </div>
    );
};

export default PageHeadingOptionsButton;