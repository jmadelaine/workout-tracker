using System;
using System.Collections.Generic;
using WorkoutTrackerApi.Models;
using WorkoutTrackerApi.Services.Interfaces;

namespace WorkoutTrackerApi.Services
{
    public class DiaryService : IDiaryService
    {
        private readonly IDataAccess _dataAccess;

        public DiaryService(IDataAccess dataAccess)
        {
            _dataAccess = dataAccess;
        }

        public List<DiaryEntry> GetEntries(string dateFromString, string dateToString)
        {
            var dateFrom = DateTime.Parse(dateFromString);
            var dateTo = DateTime.Parse(dateToString);

            var existingEntries = _dataAccess.GetDiaryEntries(dateFrom, dateTo);

            // order entries, make sure there are no duplicates,
            // calculate how many entries there should be (dateTo.Date - dateFrom.Date)
            // add new entry for each missing item in correct place
            // return complete list

            // Mock response for now
            return new List<DiaryEntry>()
            {
                new DiaryEntry
                {
                    Date = dateFromString,
                    Workouts = new List<Workout>
                    {
                        new Workout
                        {
                            Exercises = new List<WorkoutExercise>
                            {
                                new WorkoutExercise
                                {
                                    ExerciseId = "1",
                                    Sets = new List<Set>
                                    {
                                        new Set
                                        {
                                            Reps = 5,
                                            WeightInKilograms = 100
                                        }
                                    },
                                }
                            },
                            Id = "1"
                        }
                    }
                }
            };
        }
    }
}
