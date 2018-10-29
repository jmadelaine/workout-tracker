using Newtonsoft.Json;
using System.Collections.Generic;

namespace WorkoutTrackerApi.Models
{
    public class WorkoutTemplate
    {
        [JsonProperty(PropertyName = "id")]
        public string Id { get; set; }
        [JsonProperty(PropertyName = "name")]
        public string Name { get; set; }
        [JsonProperty(PropertyName = "exercises")]
        public List<WorkoutExercise> Exercises { get; set; }
    }
}
