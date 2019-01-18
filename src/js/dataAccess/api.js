import axios from 'axios'

/*
 *   Requests are wrapped in an object that exposes two functions:
 *       execute({params})
 *       cancel()
 *
 *   To make a request from anywhere in the app, call apiRequestBuilder.buildRequest({apiRequest})
 *   where {apiRequest} is a constant API_REQUESTS.
 *   You can then call execute({params}) on the returned object to perform the request, where {params} are any
 *   parameters that need to be passed in the request, and cancel() to cancel the request.
 *
 *   A cancelled request will throw an error upon resolving which has the message 'cancelled'.
 *
 *   TODO Should we allow cancelling of post requests???
 */

export const API_REQUESTS = {
    GET_ALL_EXERCISES: 'GET_ALL_EXERCISES',
    GET_ALL_WORKOUT_TEMPLATES: 'GET_ALL_WORKOUT_TEMPLATES',
    GET_DIARY_ENTRIES: 'GET_DIARY_ENTRIES',
}

export class apiHelper {
    handleError = (error, message) => {
        if (error.message !== 'cancelled') {
            console.log(`${message} - ${error.message}`)
        }
    }

    buildRequest = apiRequest => {
        switch (apiRequest) {
            case API_REQUESTS.GET_ALL_EXERCISES:
                return getAllExercises()

            case API_REQUESTS.GET_ALL_WORKOUT_TEMPLATES:
                return getAllWorkoutTemplates()

            case API_REQUESTS.GET_DIARY_ENTRIES:
                return getDiaryEntries()

            // TODO: make default more robust
            default:
                return {
                    execute: async () => {
                        console.log('There is no matching request')
                    },
                    cancel: async () => {
                        console.log('There is no matching request')
                    },
                }
        }
    }
}

const getAllExercises = () => {
    const endpoint = 'http://localhost:56969/exercises/getAllExercises'
    const cancelTokenSource = axios.CancelToken.source()
    return {
        cancel: () => cancelTokenSource.cancel('cancelled'),
        execute: () => {
            console.log('fetching exercises from ' + endpoint)
            return axios.get(endpoint, {
                cancelToken: cancelTokenSource.token,
            })
        },
    }
}

const saveExercise = exercise => {
    const endpoint = 'http://localhost:56969/exercises/saveExercise'
    console.log('saving exercise...')
    return axios.post(endpoint, exercise)
}

const getAllWorkoutTemplates = () => {
    const endpoint =
        'http://localhost:56969/workouttemplates/getAllWorkoutTemplates'
    const cancelTokenSource = axios.CancelToken.source()
    return {
        cancel: () => cancelTokenSource.cancel('cancelled'),
        execute: () => {
            console.log('fetching user workout templates from ' + endpoint)
            return axios.get(endpoint, {
                cancelToken: cancelTokenSource.token,
            })
        },
    }
}

const saveWorkout = workout => {
    const endpoint =
        'http://localhost:56969/workouttemplates/saveworkouttemplate'
    console.log('Saving workout to API...')
    return axios.post(endpoint, workout)
}

const getDiaryEntries = () => {
    const endpoint = 'http://localhost:56969/diary/getEntries'
    const cancelTokenSource = axios.CancelToken.source()
    return {
        cancel: () => cancelTokenSource.cancel('cancelled'),
        execute: (dateFrom, dateTo) => {
            console.log(`Getting diary entries from ${dateFrom} to ${dateTo}`)
            return axios.get(endpoint, {
                cancelToken: cancelTokenSource.token,
                params: {
                    dateFrom,
                    dateTo,
                },
            })
        },
    }
}
