import React, { Component } from 'react';
import MainMenu from './MainMenu/MainMenu.js';
import Pages from '../enums/pages.js';
import CreatePage from './CreatePage/CreatePage.js';
import DiaryPage from './DiaryPage/DiaryPage.js';
import DashboardPage from './DashboardPage/DashboardPage.js';
import StatsPage from './StatsPage/StatsPage.js';
import Api from '../dataAccess/api.js';
import ErrorPopupContainer from './ErrorPopup/ErrorPopupContainer.js';
import Util from './../utils/util.js';

class App extends React.Component {
  state = {
    errors: [],
    page: Pages.create,
    exercises: [],
    userWorkouts: []
  };

  componentDidCatch(error, info) {
    // Display fallback UI
    // You can also log the error to an error reporting service
    console.log('App => componentDidCatch => handle errors here!');
  }

  componentDidMount = () => {
    this.getExercises();
    this.getUserWorkouts();
  }

  getExercises = () => {
    Api.getExercises()
      .then((response) => {
        this.setState({
          exercises: response.data
        });
      })
      .catch((error) => {
        this.pushErrorToErrors('Retrieve exercises', error);
      });
  };

  getUserWorkouts = () => {
    Api.getUserWorkouts()
      .then((response) => {
        this.setState({
          userWorkouts: response.data
        });
      })
      .catch((error) => {
        this.pushErrorToErrors('Retrieve user workouts', error);
      });
  };

  setPage = (page) => {
    this.setState({
      page: page
    });
  };

  pushErrorToErrors = (action, error) => {
    let errorId = Util.generateId();
    this.setState((prevState) => ({
      errors: prevState.errors.concat({
        id: errorId,
        action: action,
        reason: error.message
      })
    }));
  };

  popErrorFromErrors = (id) => {
    this.setState((prevState) => ({
      errors: prevState.errors.filter(e => e.id !== id)
    }));
  };

  getErrorPopup = () => {
    if (this.state.errors.length > 0) {
      return (
        <ErrorPopupContainer errors={this.state.errors} removeError={this.popErrorFromErrors} />
      );
    }

    return false;
  };

  render() {
    let errorPopup = this.getErrorPopup();

    let currentPage;

    switch (this.state.page) {
      case Pages.diary:
        currentPage = (<DiaryPage exercises={this.state.exercises} />);
        break;
      case Pages.create:
        currentPage = (<CreatePage
          exercises={this.state.exercises}
          workouts={this.state.userWorkouts}
          updateWorkouts={this.getUserWorkouts} />);
        break;
      case Pages.stats:
        currentPage = (<StatsPage exercises={this.state.exercises} />);
        break;
      case Pages.dashboard:
      default:
        currentPage = (<DashboardPage exercises={this.state.exercises} />);
        break;
    }

    return (
      <div>
        {errorPopup}
        <MainMenu setPage={this.setPage} />
        {currentPage}
      </div>
    );
  };
}

export default App;