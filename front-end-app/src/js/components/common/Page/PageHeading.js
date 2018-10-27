import React from 'react';

const PageHeading = (props) => {
    return (
        <div className="page-heading">
            {props.leftButton}
            <div className="page-heading-text">{props.text}</div>
            {props.rightButton}
        </div>
    );
};

export default PageHeading;