using System;
using System.Threading;
using Microsoft.AspNetCore.Mvc;
using WorkoutTrackerApi.Models;
using WorkoutTrackerApi.Services.Interfaces;

namespace WorkoutTrackerApi.Controllers
{
    [Consumes("application/json")]
    [Produces("application/json")]
    [Route("workouttemplates")]
    public class WorkoutTemplateController : Controller
    {
        private readonly IWorkoutTemplateService _userDataService;

        public WorkoutTemplateController(IWorkoutTemplateService userDataService)
        {
            _userDataService = userDataService;
        }

        [HttpGet]
        [Route("getAllWorkoutTemplates")]
        public IActionResult GetUserWorkouts()
        {
            try
            {
                // Wait 2 seconds to emulate real response time
                Thread.Sleep(2000);

                var response = _userDataService.GetUserWorkouts();

                return Ok(response);
            }
            catch (Exception e)
            {
                return NotFound(e.Message);
            }
        }

        [HttpPost]
        [Route("saveWorkoutTemplate")]
        public IActionResult SaveUserWorkout([FromBody]WorkoutTemplate workout)
        {
            try
            {
                _userDataService.SaveUserWorkout(workout);

                return Ok();
            }
            catch (Exception e)
            {
                return NotFound(e.Message);
            }
        }
    }
}