import React from 'react';
import Svg from '../../../utils/Svg';

const MenuIconButtonBase = (props) => {
    return (
        <Svg
            className="menu-icon-button"
            onClick={props.onClick}
            src={props.src} />
    );
};

export default MenuIconButtonBase;