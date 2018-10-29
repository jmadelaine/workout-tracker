using System;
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
        [Route("getworkouttemplates")]
        public IActionResult GetUserWorkouts()
        {
            try
            {
                var response = _userDataService.GetUserWorkouts();

                return Ok(response);
            }
            catch (Exception e)
            {
                return NotFound(e.Message);
            }
        }

        [HttpPost]
        [Route("saveworkouttemplate")]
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