import React, { Component } from "react";

const PageHeading = (props) => {
    return (
        <div className="page-heading">
            <h1>{props.pageHeading}</h1>
            <h2>{props.pageSubHeading || 'Subtitle'}</h2>
        </div>
    );
};

export default PageHeading; 