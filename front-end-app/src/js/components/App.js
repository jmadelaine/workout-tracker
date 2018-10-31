import React from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import pageTypes from '../enums/pageTypes';

import NotificationContainer from './notifications/NotificationContainer';
import MainMenu from './common/navigation/MainMenu/MainMenu';
import Page from './common/Page/Page';
import * as breadcrumbActions from '../redux/actions/breadcrumbActions';
import * as notificationActions from '../redux/actions/notificationActions';
import * as exerciseActions from '../redux/actions/exerciseActions';
import * as workoutTemplateActions from '../redux/actions/workoutTemplateActions';

class App extends React.Component {
  componentDidMount = () => {
    this.props.actions.loadExercises();
    this.props.actions.loadWorkoutTemplates();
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
      ...notificationActions,
      ...breadcrumbActions,
      ...exerciseActions,
      ...workoutTemplateActions
    }, dispatch)
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(App);