using System;
using Microsoft.AspNetCore.Mvc;
using WorkoutTrackerApi.Models;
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
        public IActionResult GetExercises()
        {
            try
            {
                var response = _exerciseService.GetExercises();

                return Ok(response);
            }
            catch (Exception e)
            {
                return NotFound(e.Message);
            }
        }

        [HttpPost]
        [Route("saveexercise")]
        public IActionResult SaveExercise([FromBody]Exercise exercise)
        {
            try
            {
                _exerciseService.SaveExercise(exercise);

                return Ok();
            }
            catch (Exception e)
            {
                return NotFound(e.Message);
            }
        }
    }
}