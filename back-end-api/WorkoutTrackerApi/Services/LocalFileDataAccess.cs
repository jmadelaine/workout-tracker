using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.IO;
using WorkoutTrackerApi.Models;
using WorkoutTrackerApi.Services.Interfaces;

namespace WorkoutTrackerApi.Services
{
    public class LocalFileDataAccess : IDataAccess
    {
        private readonly string _userWorkoutFilePath;
        private readonly string _exercisesFilePath;

        public LocalFileDataAccess()
        {
            _userWorkoutFilePath = "C:\\GitHome\\WorkoutTracker\\testData\\userWorkouts.json";
            _exercisesFilePath = "C:\\GitHome\\WorkoutTracker\\testData\\exercises.json";
        }

        public List<Exercise> GetExercises()
        {
            var dataString = File.ReadAllText(_exercisesFilePath);
            return JsonConvert.DeserializeObject<List<Exercise>>(dataString);
        }

        public List<Workout> GetUserWorkouts()
        {
            var dataString = File.ReadAllText(_userWorkoutFilePath);
            return JsonConvert.DeserializeObject<List<Workout>>(dataString);
        }

        public void SaveUserWorkout(Workout workout)
        {
            throw new NotImplementedException();
        }
    }
}
