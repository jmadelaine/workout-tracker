import React, { Component } from "react";
import PageHeading from './../GenericPage/PageHeading.js';
import Page from '../../enums/pages.js';

class StatsPage extends React.Component {
    render() {
        return (
            <div className="page">
                <PageHeading pageHeading={Page.stats}/>
            </div>
        );
    };
}

export default StatsPage;