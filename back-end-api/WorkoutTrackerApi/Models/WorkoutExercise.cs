using Newtonsoft.Json;

namespace WorkoutTrackerApi.Models
{
    public class WorkoutExercise
    {
        [JsonProperty(PropertyName = "id")]
        public string Id { get; set; }
        [JsonProperty(PropertyName = "exerciseId")]
        public string ExerciseId { get; set; }
        [JsonProperty(PropertyName = "sets")]
        public int Sets { get; set; }
        [JsonProperty(PropertyName = "reps")]
        public int Reps { get; set; }
        [JsonProperty(PropertyName = "weightInKg")]
        public decimal WeightInKilograms { get; set; }
    }
}