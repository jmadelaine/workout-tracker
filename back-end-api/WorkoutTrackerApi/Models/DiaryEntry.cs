using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace WorkoutTrackerApi.Models
{
    public class DiaryEntry
    {
        public DateTime Date { get; set; }
        public List<Workout> Workouts { get; set; }
    }
}
