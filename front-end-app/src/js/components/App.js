import React from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import pageTypes from '../enums/pageTypes';

import NotificationContainer from './notifications/NotificationContainer';
import MainMenu from './common/navigation/MainMenu/MainMenu';
import Page from './common/Page/Page';
import * as breadcrumbsActions from '../redux/actions/breadcrumbsActions';
import * as notificationsActions from '../redux/actions/notificationsActions';
import * as exercisesActions from '../redux/actions/exercisesActions';
import * as workoutTemplatesActions from '../redux/actions/workoutTemplatesActions';
import * as dateTimeActions from '../redux/actions/dateTimeActions';

class App extends React.Component {
  componentDidMount = () => {
    this.props.actions.setCurrentDate();
    this.props.actions.loadAllExercises();
    this.props.actions.loadAllWorkoutTemplates();
  }

  getCurrentPageType = () => {
    let crumbs = this.props.breadcrumbs;
    return (crumbs.length > 0) ? crumbs[crumbs.length - 1] : pageTypes.dashboard;
  };

  render() {
    let currentPageType = this.getCurrentPageType();
    
    return (
      <div>
        <NotificationContainer
          notifications={this.props.notifications}
          removeNotification={this.props.actions.removeNotification} />
        <MainMenu setPage={this.props.actions.setFirstBreadcrumb} />
        <Page pageType={currentPageType} />
      </div>
    );
  };
}

function mapStateToProps(state, ownProps) {
  return {
    breadcrumbs: state.breadcrumbs.breadcrumbs,
    notifications: state.notifications.notifications
  };
}

function mapDispatchToProps(dispatch) {
  return {
    actions: bindActionCreators({
      ...dateTimeActions,
      ...notificationsActions,
      ...breadcrumbsActions,
      ...exercisesActions,
      ...workoutTemplatesActions
    }, dispatch)
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(App);