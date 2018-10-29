import React from 'react';
import IconButtonBase from './IconButtonBase';
import { ICONS } from '../../../constants';

const MenuDiaryButton = (props) => {
    return (
        <IconButtonBase
            className="icon-button-menu"
            handleClick={props.handleClick}
            icon={ICONS.BOOK} />
    );
};

export default MenuDiaryButton;