import React from 'react';
import IconButtonBase from './IconButtonBase';
import { ICONS } from '../../../constants';

const MenuDashboardButton = (props) => {
    return (
        <IconButtonBase
            className="icon-button-menu"
            handleClick={props.handleClick}
            icon={ICONS.DASHBOARD} />
    );
};

export default MenuDashboardButton;