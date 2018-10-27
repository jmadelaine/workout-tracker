import React from 'react';
import Api from '../dataAccess/api';
import Util from '../utils/util';
import pageTypes from './../enums/pageTypes';
import ErrorContainer from './errors/ErrorContainer';
import MainMenu from './common/navigation/MainMenu/MainMenu';
import Page from './common/Page/Page';

class App extends React.Component {
  state = {
    errors: [],
    breadcrumbs: [],
    exercises: [],
    workouts: []
  };

  componentDidMount = () => {
    this.getExercises();
    this.getWorkouts();
  }

  // Initialization
  getExercises = () => {
    Api.getExercises()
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
    Api.getWorkouts()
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
    let errorId = Util.generateId();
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

  // Breadcrumbs
  addBreadcrumb = (page) => {
    this.setState((prevState) => ({
      breadcrumbs: [...prevState.breadcrumbs, page]
    }));
  };

  removeBreadcrumb = () => {
    if (this.state.breadcrumbs.length > 0) {
      this.setState((prevState) => ({
        breadcrumbs: prevState.breadcrumbs.slice(0, prevState.breadcrumbs.length - 1)
      }));
    }
  };

  setFirstBreadcrumb = (page) => {
    this.setState({
      breadcrumbs: [page]
    });
  };

  getCurrentPageType = () => {
    let crumbs = this.state.breadcrumbs;
    return (crumbs.length > 0) ? crumbs[crumbs.length - 1] : pageTypes.dashboard;
  };

  render() {
    let currentPageType = this.getCurrentPageType();

    return (
      <div>
        <ErrorContainer
          errors={this.state.errors}
          removeError={this.popErrorFromErrorQueue} />
        <MainMenu setPage={this.setFirstBreadcrumb} />
        <Page pageType={currentPageType} />
      </div>
    );
  };
}

export default App;