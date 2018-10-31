using System;
using WorkoutTrackerApi.Models;

namespace WorkoutTrackerApi.Services.Interfaces
{
    public interface IDiaryService
    {
        DiaryEntry GetEntry(DateTime date);
    }
}
