using System;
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

        public DiaryEntry GetEntry(DateTime date)
        {
            return _dataAccess.GetDiaryEntry(date);
        }
    }
}
