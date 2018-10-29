import axios from 'axios';

const api = {};

api.getExercises = () => {
    let endpoint = 'http://localhost:56969/exercises/getexercises';
    console.log('fetching exercises from ' + endpoint);
    return axios.get(endpoint);
}

api.saveExercise = (exercise) => {
    let endpoint = 'http://localhost:56969/exercises/saveexercise';
    console.log('saving exercise...');
    return axios.post(endpoint, exercise);
}

api.getWorkoutTemplates = () => {
    let endpoint = 'http://localhost:56969/workouttemplates/getworkouttemplates';
    console.log('fetching user workout templates from ' + endpoint);
    return axios.get(endpoint);
}

api.saveWorkout = (workout) => {
    let endpoint = 'http://localhost:56969/userdata/saveuserworkout';
    console.log('Saving workout to API...');
   return axios.post(endpoint, workout);
}

export default api;