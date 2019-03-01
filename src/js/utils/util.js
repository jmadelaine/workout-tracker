export const generateId = () => {
    return ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, c =>
        (c ^ (window.crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))).toString(16)
    )
}

export const isPositiveInteger = str => {
    var n = Math.floor(Number(str))
    return n !== Infinity && String(n) === str && n > 0
}

const _padStringWithLeadingZeros = (str, characterCount) => {
    while (str.length < characterCount) str = '0' + str
    return str
}

export const filterExercisesByNameSubstring = (exercises, substring) => {
    const searchTerm = substring.trim().toLowerCase()
    return searchTerm.length === 0 ? [] : exercises.filter(e => e.name.toLowerCase().includes(searchTerm))
}

// TODO: this is specific to exercise with implemented data.
// make so we can define
// TODO: if search results contain exercise with exact name (case insensitive)
// we should show this single exercise at the top of the list, then filter the rest as below
export const sortExercises = (exercises, searchTerm) => {
    // TODO: need to apply same string cleaning to searchTerm as on server so we get correct match
    return exercises.sort((a, b) => {
        // return b.hasUserImplemented !== a.hasUserImplemented
        //     ? b.hasUserImplemented
        //         ? 1
        //         : -1
        return a.name === searchTerm
            ? -1
            : b === searchTerm
            ? 1
            : b.usersWhoImplementedCount !== a.usersWhoImplementedCount
            ? b.usersWhoImplementedCount > a.usersWhoImplementedCount
                ? 1
                : -1
            : b.name < a.name
    })
}
