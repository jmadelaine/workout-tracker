import React, { Component } from 'react';
import Page from '../../enums/page.js';
import MainMenuItem from '../MainMenuItem.js';

class TopMenu extends React.Component {
    
    render () {
        return (
            <div className="main-menu">
                <MainMenuItem page={Page.dashboard} setPage={this.props.setPage} />
                <MainMenuItem page={Page.diary} setPage={this.props.setPage} />
                <MainMenuItem page={Page.stats} setPage={this.props.setPage} />
                <MainMenuItem page={Page.create} setPage={this.props.setPage} />
            </div>
        );
    };
};

export default TopMenu;