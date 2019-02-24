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
