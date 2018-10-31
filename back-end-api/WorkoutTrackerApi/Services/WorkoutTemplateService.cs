using System;
using System.Collections.Generic;
using WorkoutTrackerApi.Models;
using WorkoutTrackerApi.Services.Interfaces;

namespace WorkoutTrackerApi.Services
{
    public class WorkoutTemplateService : IWorkoutTemplateService
    {
        private readonly IDataAccess _dataAccess;

        public WorkoutTemplateService(IDataAccess dataAccess)
        {
            _dataAccess = dataAccess;
        }

        public List<WorkoutTemplate> GetUserWorkouts()
        {
            return _dataAccess.GetWorkoutTemplates();
        }

        public void SaveUserWorkout(WorkoutTemplate workout)
        {
            // TODO: Need error checking here

            if (workout == null
                || string.IsNullOrEmpty(workout.Id)
                || string.IsNullOrEmpty(workout.Name)
                || workout.Exercises == null)
            {
                throw new ArgumentException("Workout is missing values", nameof(workout));
            }

            _dataAccess.SaveWorkoutTemplate(workout);
        }
    }
}
