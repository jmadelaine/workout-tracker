using System;
using System.Threading;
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
        [Route("getAllExercises")]
        public IActionResult GetAllExercises()
        {
            try
            {
                // Wait 4 seconds to emulate real response time
                Thread.Sleep(4000);

                var response = _exerciseService.GetExercises();

                return Ok(response);
            }
            catch (Exception e)
            {
                return NotFound(e.Message);
            }
        }

        [HttpPost]
        [Route("saveExercise")]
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