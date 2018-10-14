namespace WorkoutTrackerApi.Models
{
    public class WorkoutExercise
    {
        public string Id { get; set; }
        public Exercise Exercise { get; set; }
        public int Sets { get; set; }
        public int Reps { get; set; }
    }
}