using Newtonsoft.Json;
using System;
namespace WorkoutTrackerApi.Models
{
    public class Set
    {
        [JsonProperty(PropertyName = "reps")]
        public int Reps { get; set; }
        [JsonProperty(PropertyName = "weightInKg")]
        public decimal WeightInKilograms { get; set; }
    }
}
