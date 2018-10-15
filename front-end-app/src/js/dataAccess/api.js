import axios from 'axios';

function Api() { }

Api.getExercises = () => {
    let endpoint = 'http://localhost:56969/exercises/getexercises';

    console.log('fetching exercises from ' + endpoint);

    return axios.get(endpoint);
}

Api.getUserWorkouts = () => {
    let endpoint = 'http://localhost:56969/userdata/getuserworkouts';

    console.log('fetching user\'s workouts from ' + endpoint);

    return axios.get(endpoint);
}

Api.saveUserWorkout = (workout) => {
    let endpoint = 'http://localhost:56969/userdata/saveuserworkout';

    console.log('Saving workout to API...');

   return axios.post(endpoint, workout);
}

export default Api;