import React from 'react';
import pageTypes from '../../../../enums/pageTypes';
import MainMenuItem from './MainMenuItem.js';

class TopMenu extends React.Component {
    
    render () {
        return (
            <div className="main-menu">
                <MainMenuItem text="Dashboard" page={pageTypes.dashboard} setPage={this.props.setPage} />
                <MainMenuItem text="Diary" page={pageTypes.diary} setPage={this.props.setPage} />
            </div>
        );
    };
};

export default TopMenu;