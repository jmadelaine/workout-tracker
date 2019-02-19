export const getStoredValue = key => {
    return JSON.parse(window.localStorage.getItem(key))
}

export const setStoredValue = (key, value) => {
    window.localStorage.setItem(key, JSON.stringify(value))
}
