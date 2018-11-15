using System;
using System.Threading;
using Microsoft.AspNetCore.Mvc;
using WorkoutTrackerApi.Models;
using WorkoutTrackerApi.Services.Interfaces;

namespace WorkoutTrackerApi.Controllers
{
    [Consumes("application/json")]
    [Produces("application/json")]
    [Route("diary")]
    public class DiaryController : Controller
    {
        private readonly IDiaryService _diaryService;

        public DiaryController(IDiaryService diaryService)
        {
            _diaryService = diaryService;
        }

        [HttpGet]
        [Route("getentries")]
        public IActionResult GetEntries([FromQuery(Name = "dateFrom")] string dateFromString, [FromQuery(Name = "dateTo")] string dateToString)
        {
            try
            {
                var response = _diaryService.GetEntries(dateFromString, dateToString);

                // Wait 2 seconds to emulate real response time
                Thread.Sleep(2000);

                return Ok(response);
            }
            catch (Exception e)
            {
                return NotFound(e.Message);
            }
        }
    }
}
