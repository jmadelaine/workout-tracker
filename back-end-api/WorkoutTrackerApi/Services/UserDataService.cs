using System.Collections.Generic;
using WorkoutTrackerApi.Models;
using WorkoutTrackerApi.Services.Interfaces;

namespace WorkoutTrackerApi.Services
{
    public class UserDataService : IUserDataService
    {
        private readonly IDataAccess _dataAccess;

        public UserDataService(IDataAccess dataAccess)
        {
            _dataAccess = dataAccess;
        }

        public List<Workout> GetUserWorkouts()
        {
            return _dataAccess.GetUserWorkouts();
        }

        public void SaveUserWorkout(Workout workout)
        {
            _dataAccess.SaveUserWorkout(workout);
        }
    }
}
