export const generateId = () => {
    return ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, c =>
        (
            c ^
            (window.crypto.getRandomValues(new Uint8Array(1))[0] &
                (15 >> (c / 4)))
        ).toString(16)
    )
}

export const isPositiveInteger = str => {
    var n = Math.floor(Number(str))
    return n !== Infinity && String(n) === str && n > 0
}

export const getRelativeDate = (date, deviationInDays) => {
    let dateTimeMs = Date.parse(date)
    if (dateTimeMs === NaN || dateTimeMs < 0) {
        //  throw new Error('could not parse date')
    }
    const msInDay = 86400000
    dateTimeMs += deviationInDays * msInDay
    return getDateStringFromDateTimeMs(dateTimeMs)
}

export const getCurrentDateString = () => {
    return getDateStringFromDateTimeMs(
        getLocalDateTimeMsFromDateTimeUtcMs(Date.now())
    )
}

export const getDateStringFromDateTimeMs = dateTimeMs => {
    const dateTime = new Date(dateTimeMs)
    const day = padStringWithLeadingZeros(dateTime.getDate().toString(), 2)
    const month = padStringWithLeadingZeros(
        (dateTime.getMonth() + 1).toString(),
        2
    )
    const year = dateTime.getFullYear()
    return `${year}-${month}-${day}`
}

export const getLocalDateTimeMsFromDateTimeUtcMs = dateTimeUtcMs => {
    const timezoneMinuteOffset = new Date(dateTimeUtcMs).getTimezoneOffset()
    const msInMinute = 60000
    return dateTimeUtcMs + timezoneMinuteOffset * msInMinute
}

const padStringWithLeadingZeros = (str, characterCount) => {
    while (str.length < characterCount) str = '0' + str
    return str
}
