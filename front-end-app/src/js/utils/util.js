function util() { }

util.generateId = () => {
    return ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, c =>
        (c ^ window.crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16)
    )
}

util.isPositiveInteger = (str) => {
    var n = Math.floor(Number(str));
    return n !== Infinity && String(n) === str && n > 0;
}

export default util;