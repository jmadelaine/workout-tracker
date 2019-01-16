import { DIARY_ENTRIES } from '../actionTypes'

export const addDiaryEntries = diaryEntries => {
    return {
        type: DIARY_ENTRIES.ADD,
        diaryEntries,
    }
}
