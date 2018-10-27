import React from 'react';
import pageTypes from '../../enums/pageTypes';
import DashboardPage from './dashboardPage/DashboardPage';
import DiaryPage from './diaryPage/DiaryPage';
import DiaryAddWorkoutPage from './diaryAddWorkoutPage/DiaryAddWorkoutPage';
import DiaryEditWorkoutPage from './diaryEditWorkoutPage/DiaryEditWorkoutPage';

function Pages() { }

Pages.getPage = (page) => {
    switch (page) {
        case pageTypes.diary:
            return (
                <DiaryPage />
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

export default Pages;