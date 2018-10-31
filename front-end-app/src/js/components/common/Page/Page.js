import React from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import pageTypes from '../../../enums/pageTypes';
import DiaryPage from '../../pages/diaryPage/DiaryPage';
import DashboardPage from '../../pages/dashboardPage/DashboardPage';
import DiaryAddWorkoutPage from '../../pages/diaryAddWorkoutPage/DiaryAddWorkoutPage';
import DiaryEditWorkoutPage from '../../pages/diaryEditWorkoutPage/DiaryEditWorkoutPage';
import PageHeading from './PageHeading';
import MenuButton from '../buttons/HeadingMenuButton';
import BackButton from '../buttons/HeadingBackButton';
import MoreButton from '../buttons/HeadingMoreButton';
import * as diaryEntriesActions from '../../../redux/actions/diaryEntriesActions';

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
        switch (this.props.pageType) {
            case pageTypes.diary:
                return (
                    <DiaryPage entries={this.props.diaryEntries} />
                );
            case pageTypes.diaryAddWorkout:
                return (
                    <DiaryAddWorkoutPage />
                );
            case pageTypes.diaryEditWorkout:
                return (
                    <DiaryEditWorkoutPage />
                );
            case pageTypes.dashboard:
            default:
                return (
                    <DashboardPage />
                );
        }
    };

    render() {
        let pageHeading = this.getPageHeading();
        let pageBody = this.getPageBody();

        return (
            <div className="page">
                {pageHeading}
                {pageBody}
            </div>
        );
    }
};

function mapStateToProps(state, ownProps) {
    return {
        diaryEntries: state.diaryEntries.diaryEntries
    };
}

function mapDispatchToProps(dispatch) {
    return {
        actions: bindActionCreators({
            ...diaryEntriesActions
        }, dispatch)
    };
};

export default connect(mapStateToProps, mapDispatchToProps)(Page);