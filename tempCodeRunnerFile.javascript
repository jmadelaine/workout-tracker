const getMyDate = dateTimeMs => {
    return new Date(dateTimeMs).toISOString()
}

console.log(getMyDate(Date.now()))
