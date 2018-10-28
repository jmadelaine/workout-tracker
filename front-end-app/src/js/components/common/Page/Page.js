import React from 'react';
import pageTypes from '../../../enums/pageTypes';
import Pages from '../../pages/Pages';
import PageHeading from './PageHeading';
import MenuButton from '../buttons/HeadingMenuButton';
import BackButton from '../buttons/HeadingBackButton';
import MoreButton from '../buttons/HeadingMoreButton';

class Page extends React.Component {
    getPageHeading = () => {
        let pageType = this.props.pageType;

        let leftButton =
            (pageType === pageTypes.dashboard) ?
                <MenuButton /> :
                <BackButton />;

        let rightButton = <MoreButton />;

        return (
            <PageHeading
                text={pageType}
                leftButton={leftButton}
                rightButton={rightButton} />
        );
    };

    getPageBody = () => {
        return Pages.getPage(this.props.pageType);
    };

    render() {
        let pageHeading = this.getPageHeading();
        let pageBody = this.getPageBody();

        return (
            <div className="page">
                {pageHeading}
                {/* {pageBody} */}
            </div>
        );
    }
};

export default Page;