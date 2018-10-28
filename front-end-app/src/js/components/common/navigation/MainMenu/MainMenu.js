import React from 'react';
import pageTypes from '../../../../enums/pageTypes';
import MainMenuItem from './MainMenuItem.js';

const MainMenu = (props) => {
    return (
        <div className="main-menu">
            <MainMenuItem text="Dashboard" page={pageTypes.dashboard} setPage={props.setPage} />
            <MainMenuItem text="Diary" page={pageTypes.diary} setPage={props.setPage} />
        </div>
    );
};

export default MainMenu;