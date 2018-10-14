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
    }
}
