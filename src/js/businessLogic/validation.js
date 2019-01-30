import isEmail from 'isemail'

export const isValidEmail = email => {
    if (email == null) {
        return false
    }
    return isEmail.validate(email)
}

export const isValidPassword = password => {
    if (password == null) {
        return false
    }
    const rgx = new RegExp('^(?=.{8,})')
    return rgx.test(password)
}

export const isValidUsername = username => {
    if (username == null) {
        return false
    }

    return username.length > 0
}
