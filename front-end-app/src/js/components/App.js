import React, { Component } from 'react';
import MainMenu from './MainMenu/MainMenu.js';
import Pages from '../enums/pages.js';
import CreatePage from './CreatePage/CreatePage.js';
import DiaryPage from './DiaryPage/DiaryPage.js';
import DashboardPage from './DashboardPage/DashboardPage.js';
import StatsPage from './StatsPage/StatsPage.js';
import Api from '../dataAccess/api.js';

class App extends React.Component {
  state = {
    page: Pages.create,
    exercises: [],
    userWorkouts: []
  };

  componentDidMount = () => {
    this.getExercises();
    this.getUserWorkouts();
  }

  setPage = (page) => {
    this.setState({
      page: page
    });
  };

  getExercises = () => {
    Api.getExercises()
      .then((response) => {
        this.setState({
          exercises: response.data
        });
      })
      .catch((ex) => {
        console.error('Could not retrieve exercises from service - ' + ex.message);
      });
  };

  getUserWorkouts = () => {
    Api.getUserWorkouts()
      .then((response) => {
        this.setState({
          userWorkouts: response.data
        });
      })
      .catch((ex) => {
        console.error('Could not retrieve user workouts from service - ' + ex.message);
      });
  };

  render() {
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
        <MainMenu setPage={this.setPage} />
        {currentPage}
      </div>
    );
  };
}

export default App;