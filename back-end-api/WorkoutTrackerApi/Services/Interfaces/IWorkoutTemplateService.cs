using System.Collections.Generic;
using WorkoutTrackerApi.Models;

namespace WorkoutTrackerApi.Services.Interfaces
{
    public interface IWorkoutTemplateService
    {
        List<WorkoutTemplate> GetUserWorkouts();
        void SaveUserWorkout(WorkoutTemplate workout);
    }
}
