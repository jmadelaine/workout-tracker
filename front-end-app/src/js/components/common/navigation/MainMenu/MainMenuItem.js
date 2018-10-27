import React from 'react';

class TopMenuItem extends React.Component {
    onClick = () => {
        this.props.setPage(this.props.page);
    };

    render() {
        return (
            <div
                className="main-menu-item"
                onClick={this.onClick}>{this.props.text}</div>
        );
    };
}

export default TopMenuItem;