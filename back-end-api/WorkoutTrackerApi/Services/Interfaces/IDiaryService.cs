using System;
using System.Collections.Generic;
using WorkoutTrackerApi.Models;

namespace WorkoutTrackerApi.Services.Interfaces
{
    public interface IDiaryService
    {
        List<DiaryEntry> GetEntries(string dateFromString, string dateToString);
    }
}
