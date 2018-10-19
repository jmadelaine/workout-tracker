import React from "react";

const PageHeading = (props) => {
    return (
        <div className="page-heading">
            <h1>{props.pageHeading}</h1>
        </div>
    );
};

export default PageHeading;