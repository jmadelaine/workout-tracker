import { WORKOUT_TEMPLATES } from '../actionTypes'

export const setWorkoutTemplates = workoutTemplates => {
    return {
        type: WORKOUT_TEMPLATES.SET,
        workoutTemplates,
    }
}

export function addWorkoutTemplate(workoutTemplate) {
    return {
        type: WORKOUT_TEMPLATES.ADD,
        workoutTemplate,
    }
}
