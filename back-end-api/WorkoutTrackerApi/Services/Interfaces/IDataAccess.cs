using System.Collections.Generic;
using WorkoutTrackerApi.Models;

namespace WorkoutTrackerApi.Services.Interfaces
{
    public interface IDataAccess
    {
        List<Workout> GetUserWorkouts();
        void SaveUserWorkout(Workout workout);
        List<Exercise> GetExercises();
    }
}
