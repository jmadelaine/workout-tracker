using Newtonsoft.Json;

namespace WorkoutTrackerApi.Models
{
    public class Exercise
    {
        [JsonProperty(PropertyName = "id")]
        public string Id { get; set; }
        [JsonProperty(PropertyName = "name")]
        public string Name { get; set; }
    }
}