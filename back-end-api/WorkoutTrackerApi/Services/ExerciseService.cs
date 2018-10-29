using System;
using System.Collections.Generic;
using WorkoutTrackerApi.Models;
using WorkoutTrackerApi.Services.Interfaces;

namespace WorkoutTrackerApi.Services
{
    public class ExerciseService : IExerciseService
    {
        private readonly IDataAccess _dataAccess;

        public ExerciseService(IDataAccess dataAccess)
        {
            _dataAccess = dataAccess;
        }

        public List<Exercise> GetExercises()
        {
            return _dataAccess.GetExercises();
        }

        public void SaveExercise(Exercise exercise)
        {
            if (exercise == null
                || string.IsNullOrEmpty(exercise.Id)
                || string.IsNullOrEmpty(exercise.Name))
            {
                throw new ArgumentException("Exercise is missing values", nameof(exercise));
            }

            _dataAccess.SaveExercise(exercise);
        }
    }
}
