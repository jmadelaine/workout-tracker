using System.Collections.Generic;
using WorkoutTrackerApi.Models;

namespace WorkoutTrackerApi.Services.Interfaces
{
    public interface IUserDataService
    {
        List<Workout> GetUserWorkouts();
        void SaveUserWorkout(Workout workout);
    }
}
