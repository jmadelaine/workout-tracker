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
        private readonly string _workoutTemplatesFilePath;
        private readonly string _exercisesFilePath;
        private readonly string _diaryEntriesPath;

        public LocalFileDataAccess()
        {
            _workoutTemplatesFilePath = ".\\..\\..\\testData\\workoutTemplates.json";
            _exercisesFilePath = ".\\..\\..\\testData\\exercises.json";
            _diaryEntriesPath = ".\\..\\..\\testData\\diaryEntries.json";
        }

        public DiaryEntry GetDiaryEntry(DateTime date)
        {
            var dataString = File.ReadAllText(_diaryEntriesPath);

            var entries = JsonConvert.DeserializeObject<List<DiaryEntry>>(dataString);

            var entry = entries.Where(e => e.Date == date).FirstOrDefault();

            if(entry == null) // not saved data for current date
            {
                // create and return new diary entry?
            }

            return entry;
        }

        public List<Exercise> GetExercises()
        {
            var dataString = File.ReadAllText(_exercisesFilePath);
            return JsonConvert.DeserializeObject<List<Exercise>>(dataString);
        }

        public void SaveExercise(Exercise exercise)
        {
            var dataString = File.ReadAllText(_exercisesFilePath);
            var exercises = JsonConvert.DeserializeObject<List<Exercise>>(dataString);

            var existingExercise = exercises.Where(w => w.Id == exercise.Id).FirstOrDefault();

            if (existingExercise != null)
            {
                exercises.Remove(existingExercise);
            }

            exercises.Add(exercise);

            exercises = exercises.OrderBy(e => e.Name).ToList();

            var newDataString = JsonConvert.SerializeObject(exercises);

            File.WriteAllText(_exercisesFilePath, newDataString);
        }

        public List<WorkoutTemplate> GetWorkoutTemplates()
        {
            var dataString = File.ReadAllText(_workoutTemplatesFilePath);
            return JsonConvert.DeserializeObject<List<WorkoutTemplate>>(dataString);
        }

        public void SaveWorkoutTemplate(WorkoutTemplate workout)
        {
            var dataString = File.ReadAllText(_workoutTemplatesFilePath);
            var workouts = JsonConvert.DeserializeObject<List<WorkoutTemplate>>(dataString);

            var existingWorkout = workouts.Where(w => w.Id == workout.Id).FirstOrDefault();

            if (existingWorkout != null)
            {
                workouts.Remove(existingWorkout);
            }

            workouts.Add(workout);

            workouts = workouts.OrderBy(w => w.Name).ToList();

            var newDataString = JsonConvert.SerializeObject(workouts);

            File.WriteAllText(_workoutTemplatesFilePath, newDataString);
        }
    }
}
