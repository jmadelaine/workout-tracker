import React from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import api from '../dataAccess/api';
import { generateId } from '../utils/util';
import pageTypes from './../enums/pageTypes';
import ErrorContainer from './errors/ErrorContainer';
import MainMenu from './common/navigation/MainMenu/MainMenu';
import Page from './common/Page/Page';
import * as breadcrumbActions from '../redux/actions/breadcrumbActions';
import * as errorActions from '../redux/actions/errorActions';

class App extends React.Component {
  state = {
    errors: [],
    exercises: [],
    workouts: []
  };

  componentDidMount = () => {
    this.getExercises();
    this.getWorkouts();
  }

  // Initialization
  getExercises = () => {
    api.getExercises()
      .then((response) => {
        this.setState({
          exercises: response.data
        });
      })
      .catch((error) => {
        this.pushErrorToErrorQueue('Retrieve exercises', error);
      });
  };

  getWorkouts = () => {
    api.getWorkouts()
      .then((response) => {
        this.setState({
          workouts: response.data
        });
      })
      .catch((error) => {
        this.pushErrorToErrorQueue('Retrieve user workouts', error);
      });
  };

  // Errors
  pushErrorToErrorQueue = (action, error) => {
    let errorId = generateId();
    let newError = {
      id: errorId,
      action: action,
      reason: error.message
    };

    this.props.actions.addError(newError);
  };

  getCurrentPageType = () => {
    let crumbs = this.props.breadcrumbs;
    return (crumbs.length > 0) ? crumbs[crumbs.length - 1] : pageTypes.dashboard;
  };

  render() {
    let currentPageType = this.getCurrentPageType();

    return (
      <div>
        <ErrorContainer
          errors={this.props.errors}
          removeError={this.props.actions.removeError} />
        <MainMenu setPage={this.props.actions.setFirstBreadcrumb} />
        <Page pageType={currentPageType} />
      </div>
    );
  };
}

function mapStateToProps(state, ownProps) {
  return {
    breadcrumbs: state.breadcrumbs.breadcrumbs,
    errors: state.errors.errors
  };
}

function mapDispatchToProps(dispatch) {
  return {
    actions: bindActionCreators({
      ...breadcrumbActions,
      ...errorActions
    }, dispatch)
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(App);