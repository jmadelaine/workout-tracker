const STRING_TABLE = {
    TEXT: 'one'
}

Object.freeze(STRING_TABLE)

STRING_TABLE.TEXT = 'two'

console.log(STRING_TABLE.TEXT)