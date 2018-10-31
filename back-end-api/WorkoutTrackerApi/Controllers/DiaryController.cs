using System;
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
        [Route("getentry")]
        public IActionResult GetEntry([FromQuery]DateTime date)
        {
            try
            {
                var response = _diaryService.GetEntry(date);

                return Ok(response);
            }
            catch (Exception e)
            {
                return NotFound(e.Message);
            }
        }
    }
}
