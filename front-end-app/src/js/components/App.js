import React from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import api from '../dataAccess/api';
import util from '../utils/util';
import pageTypes from './../enums/pageTypes';
import ErrorContainer from './errors/ErrorContainer';
import MainMenu from './common/navigation/MainMenu/MainMenu';
import Page from './common/Page/Page';
import breadcrumbActions from '../redux/actions/breadcrumbActions';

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
    let errorId = util.generateId();
    this.setState((prevState) => ({
      errors: [...prevState.errors,
      {
        id: errorId,
        action: action,
        reason: error.message
      }]
    }));
  };

  popErrorFromErrorQueue = (id) => {
    this.setState((prevState) => ({
      errors: prevState.errors.filter(e => e.id !== id)
    }));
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
          errors={this.state.errors}
          removeError={this.popErrorFromErrorQueue} />
        <MainMenu setPage={this.props.breadcrumbActions.setFirstBreadcrumb} />
        <Page pageType={currentPageType} />
      </div>
    );
  };
}

function mapStateToProps(state, ownProps) {
  return {
    breadcrumbs: state.breadcrumbs.breadcrumbs
  };
}

function mapDispatchToProps(dispatch) {
  return {
    breadcrumbActions: bindActionCreators(breadcrumbActions, dispatch)
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(App);