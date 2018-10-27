import React from 'react';
import MenuIconButton from '../buttons/MenuIconButtonBase';

const PageHeadingMenuButton = (props) => {
    return (
        <div className="page-heading-left-button">
            <MenuIconButton
                onClick={props.handleClick}
                src="src/img/svg/menu.svg" />
        </div>
    );
};

export default PageHeadingMenuButton;