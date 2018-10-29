using System.Collections.Generic;
using WorkoutTrackerApi.Models;

namespace WorkoutTrackerApi.Services.Interfaces
{
    public interface IExerciseService
    {
        List<Exercise> GetExercises();
        void SaveExercise(Exercise exercise);
    }
}
