using Newtonsoft.Json;
using System.Collections.Generic;

namespace WorkoutTrackerApi.Models
{
    public class WorkoutExercise
    {
        [JsonProperty(PropertyName = "exerciseId")]
        public string ExerciseId { get; set; }
        [JsonProperty(PropertyName = "sets")]
        public List<Set> Sets { get; set; }
    }
}