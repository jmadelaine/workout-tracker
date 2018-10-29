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
            if (workout == null
                || string.IsNullOrEmpty(workout.Id)
                || string.IsNullOrEmpty(workout.Name)
                || workout.Exercises == null)
            {
                throw new ArgumentException("Workout is missing values", nameof(workout));
            }

            foreach(var exercise in workout.Exercises)
            {
                if (string.IsNullOrEmpty(exercise.Id)
                    || exercise.Sets < 1
                    || exercise.Reps < 1
                    || exercise.Exercise == null
                    || string.IsNullOrEmpty(exercise.Exercise.Id)
                    || string.IsNullOrEmpty(exercise.Exercise.Name))
                {
                    throw new ArgumentException("Workout is missing values", nameof(workout));
                }

                // Also need to check that the stated exercise id is a valid exercise in the exercises db
            }

            _dataAccess.SaveWorkoutTemplate(workout);
        }
    }
}
