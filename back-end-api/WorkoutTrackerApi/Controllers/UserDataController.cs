using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Mvc;
using WorkoutTrackerApi.Models;
using WorkoutTrackerApi.Services.Interfaces;

namespace WorkoutTrackerApi.Controllers
{
    [Consumes("application/json")]
    [Produces("application/json")]
    [Route("userdata")]
    public class UserDataController : Controller
    {
        private readonly IUserDataService _userDataService;

        public UserDataController(IUserDataService userDataService)
        {
            _userDataService = userDataService;
        }

        [HttpGet]
        [Route("getuserworkouts")]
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
        [Route("saveuserworkout")]
        public IActionResult SaveUserWorkout([FromBody]Workout workout)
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