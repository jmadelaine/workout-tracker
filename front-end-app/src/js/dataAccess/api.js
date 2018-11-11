import axios from 'axios'

const api = {}

api.getExercises = () => {
    const endpoint = 'http://localhost:56969/exercises/getexercises'
    console.log('fetching exercises from ' + endpoint)
    return axios.get(endpoint)
}

api.saveExercise = (exercise) => {
    const endpoint = 'http://localhost:56969/exercises/saveexercise'
    console.log('saving exercise...')
    return axios.post(endpoint, exercise)
}

api.getWorkoutTemplates = () => {
    const endpoint = 'http://localhost:56969/workouttemplates/getworkouttemplates'
    console.log('fetching user workout templates from ' + endpoint)
    return axios.get(endpoint)
}

api.saveWorkout = (workout) => {
    const endpoint = 'http://localhost:56969/workouttemplates/saveworkouttemplate'
    console.log('Saving workout to API...')
    return axios.post(endpoint, workout)
}

api.getDiaryEntries = (dateFrom, dateTo) => {
    const endpoint = 'http://localhost:56969/diary/getentries'
    console.log(`Getting diary entries from ${dateFrom} to ${dateTo}`)
    return axios.get(endpoint, {
        params: {
            dateFrom,
            dateTo
        }
    })
}

export default api