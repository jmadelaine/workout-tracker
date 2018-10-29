import React from 'react';
import pageTypes from '../../../../enums/pageTypes';
import MainMenuItem from './MainMenuItem.js';
import DashboardButton from '../../buttons/MenuDashboardButton';
import DiaryButton from '../../buttons/MenuDiaryButton';

class MainMenu extends React.Component {

    setPageToDashboard = () => {
        this.props.setPage(pageTypes.dashboard);
    };

    setPageToDiary = () => {
        this.props.setPage(pageTypes.diary);
    };

    render() {
        return (
            <div className="main-menu">
                <DashboardButton handleClick={this.setPageToDashboard} />
                <DiaryButton handleClick={this.setPageToDiary} />
            </div>
        );
    }
};

export default MainMenu;