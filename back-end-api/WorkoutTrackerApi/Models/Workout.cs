using System.Collections.Generic;

namespace WorkoutTrackerApi.Models
{
    public class Workout
    {
        public string Id { get; set; }
        public string Name { get; set; }
        public List<WorkoutExercise> Exercises { get; set; }
    }
}
