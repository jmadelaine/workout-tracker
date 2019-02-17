const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
]

const _getLocalDateTimeMsFromDateTimeUtcMs = dateTimeUtcMs => {
    const msInMinute = 60000
    const timezoneMinuteOffset = new Date(dateTimeUtcMs).getTimezoneOffset()
    return dateTimeUtcMs + timezoneMinuteOffset * msInMinute
}

const _getDateStringFromDateTimeMs = dateTimeMs => {
    return new Date(dateTimeMs).toISOString().split('T', 1)[0]
}

// Returns date such as 'Sunday, 17 Feb 2019'
const _getFriendlyDateString = dateString => {
    const date = new Date(`${dateString}T00:00:00.000Z`)
    return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()].substring(0, 3)} ${date.getFullYear()}`
}

export const getCurrentDateString = () => {
    return _getDateStringFromDateTimeMs(_getLocalDateTimeMsFromDateTimeUtcMs(Date.now()))
}

export const getDateFromDayOffset = (date, dayOffset) => {
    let dateTimeMs = Date.parse(date)
    if (dateTimeMs === NaN || dateTimeMs < 0) {
        throw new Error(`could not parse date: ${date}`)
    }
    const msInDay = 86400000
    dateTimeMs += dayOffset * msInDay
    return _getDateStringFromDateTimeMs(dateTimeMs)
}

// Applies a mapping for 'Yesterday', Today', and 'Tomorrow' over friendly date string
export const getFriendlyRelativeDateString = dateString => {
    const currentDateString = getCurrentDateString()
    if (currentDateString === dateString) {
        return 'Today'
    }
    const currentDateFrags = currentDateString.split('-')
    const dateFrags = dateString.split('-')
    if (dateFrags.length < 3) {
        throw new Error(`date format does not contain year, month, and day: ${dateString}`)
    }

    if (dateFrags[0] === currentDateFrags[0] && dateFrags[1] === currentDateFrags[1]) {
        const dayDifference = parseInt(dateFrags[2]) - parseInt(currentDateFrags[2])
        if (dayDifference === 1) {
            return 'Tomorrow'
        }
        if (dayDifference === -1) {
            return 'Yesterday'
        } else {
            return _getFriendlyDateString(dateString)
        }
    }

    return _getFriendlyDateString(dateString)
}
