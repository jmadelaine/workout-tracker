using System.Collections.Generic;
using WorkoutTrackerApi.Models;

namespace WorkoutTrackerApi.Services.Interfaces
{
    public interface IDataAccess
    {
        List<WorkoutTemplate> GetWorkoutTemplates();
        void SaveWorkoutTemplate(WorkoutTemplate workout);
        List<Exercise> GetExercises();
        void SaveExercise(Exercise exercise);
    }
}
