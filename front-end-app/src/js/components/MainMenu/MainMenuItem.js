import React, { Component } from 'react';

class TopMenuItem extends React.Component {
    handleMenuItemClick = () => {
        this.props.setPage(this.props.page);
    };

    render() {
        return (
            <span className="main-menu-item" onClick={this.handleMenuItemClick}>{this.props.page}</span>
        );
    };
}

export default TopMenuItem;