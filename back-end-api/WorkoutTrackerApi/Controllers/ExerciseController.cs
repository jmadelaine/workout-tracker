using System;
using Microsoft.AspNetCore.Mvc;
using WorkoutTrackerApi.Services.Interfaces;

namespace WorkoutTrackerApi.Controllers
{
    [Consumes("application/json")]
    [Produces("application/json")]
    [Route("exercises")]
    public class ExerciseController : Controller
    {
        private readonly IExerciseService _exerciseService;

        public ExerciseController(IExerciseService exerciseService)
        {
            _exerciseService = exerciseService;
        }

        [HttpGet]
        [Route("getexercises")]
        public IActionResult GetUserWorkouts()
        {
            try
            {
                var response = _exerciseService.GetExercises();

                return Ok(response);
            }
            catch (Exception e)
            {
                return NotFound();
            }
        }
    }
}