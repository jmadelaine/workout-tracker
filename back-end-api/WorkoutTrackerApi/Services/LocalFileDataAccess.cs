using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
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
            _userWorkoutFilePath = ".\\..\\..\\testData\\userWorkouts.json";
            _exercisesFilePath = ".\\..\\..\\testData\\exercises.json";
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
            var dataString = File.ReadAllText(_userWorkoutFilePath);
            var workouts = JsonConvert.DeserializeObject<List<Workout>>(dataString);

            var existingWorkout = workouts.Where(w => w.Id == workout.Id).FirstOrDefault();

            if (existingWorkout != null)
            {
                workouts.Remove(existingWorkout);
            }

            workouts.Add(workout);

            workouts = workouts.OrderBy(w => w.Name).ToList();

            var newDataString = JsonConvert.SerializeObject(workouts);

            // write to file

            File.WriteAllText(_userWorkoutFilePath, newDataString);
        }
    }
}
