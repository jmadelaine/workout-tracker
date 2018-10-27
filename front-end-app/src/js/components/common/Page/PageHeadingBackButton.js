import React from 'react';
import MenuIconButtonBase from '../buttons/MenuIconButtonBase';

const PageHeadingBackButton = (props) => {
    return (
        <div className="page-heading-left-button">
            <MenuIconButtonBase
                onClick={props.handleClick}
                src="src/img/svg/back.svg" />
        </div>
    );
};

export default PageHeadingBackButton;