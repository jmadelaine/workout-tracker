import React, { useState } from 'react'
import { Mutation } from 'react-apollo'

import { withStyles } from '@material-ui/core/styles'
import { CssBaseline, Paper } from '@material-ui/core'
import PersonIcon from '@material-ui/icons/Person'

import MUTATIONS from '../../../database/mutations'
import STRING_TABLE from '../../../stringTable'
import ROUTES from '../../../routes'

import { isValidPassword, isValidEmail, isValidUsername } from '../../../businessLogic/validation'

import Loading from '../common/loading'
import Icon from '../common/icon'
import Heading from '../common/heading'
import Form from '../common/form'
import Error from '../common/error'
import PasswordFormControl from '../formControls/passwordFormControl'
import UsernameFormControl from '../formControls/usernameFormControl'
import EmailFormControl from '../formControls/emailFormControl'
import Submit from '../common/submit'
import Navigation from '../common/navigation'
import Link from '../common/link'

const styles = theme => ({
    main: {
        width: 'auto',
        display: 'block', // Fix IE 11 issue.
        marginLeft: theme.spacing.unit * 3,
        marginRight: theme.spacing.unit * 3,
        [theme.breakpoints.up(400 + theme.spacing.unit * 3 * 2)]: {
            width: 400,
            marginLeft: 'auto',
            marginRight: 'auto',
        },
    },
    paper: {
        marginTop: theme.spacing.unit * 8,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: `${theme.spacing.unit * 2}px ${theme.spacing.unit * 3}px ${theme.spacing.unit * 3}px`,
    },
})

const SignUp = props => {
    const { classes, email, setEmail, username, setUsername, showEmailVerificationSent } = props
    const [password, setPassword] = useState('')
    const [isPasswordValid, setIsPasswordValid] = useState(true)
    const [isEmailValid, setIsEmailValid] = useState(true)
    const [isUsernameValid, setIsUsernameValid] = useState(true)
    const [isEmailAvailable, setIsEmailAvailable] = useState(true)
    const [isUsernameAvailable, setIsUsernameAvailable] = useState(true)
    const [isUnknownError, setIsUnknownError] = useState(false)

    return (
        <Mutation
            mutation={MUTATIONS.SIGN_UP}
            onError={err => {
                const emailTaken = err.message.includes('email is taken')
                const usernameTaken = err.message.includes('username is taken')

                if (emailTaken) {
                    setIsEmailAvailable(false)
                }
                if (usernameTaken) {
                    setIsUsernameAvailable(false)
                }

                if (!emailTaken && !usernameTaken) {
                    setIsUnknownError(true)
                }
            }}
            onCompleted={data => {
                if (data.signUp) {
                    showEmailVerificationSent()
                }
            }}
        >
            {(signUp, { loading }) => (
                <main className={classes.main}>
                    <CssBaseline />
                    <Paper className={classes.paper}>
                        <Loading isVisible={loading} />
                        <Icon icon={<PersonIcon />} />
                        <Heading text={STRING_TABLE.PAGES.SIGN_UP.HEADING} />
                        <Form>
                            <Error text={STRING_TABLE.FORMS.ERRORS.SUBMIT} isVisible={isUnknownError} />
                            <EmailFormControl
                                email={email}
                                isError={!isEmailValid || !isEmailAvailable}
                                onValueChange={e => {
                                    if (isValidEmail(e.target.value)) {
                                        setIsEmailValid(true)
                                    }
                                    setIsEmailAvailable(true)
                                    setEmail(e.target.value)
                                }}
                            />
                            <Error
                                text={
                                    isEmailAvailable
                                        ? STRING_TABLE.FORMS.FIELDS.EMAIL.COMPLEXITY
                                        : STRING_TABLE.FORMS.FIELDS.EMAIL.IN_USE
                                }
                                isVisible={!isEmailValid || !isEmailAvailable}
                            />
                            <UsernameFormControl
                                username={username}
                                isError={!isUsernameValid || !isUsernameAvailable}
                                onValueChange={e => {
                                    if (isValidUsername(e.target.value)) {
                                        setIsUsernameValid(true)
                                    }
                                    setIsUsernameAvailable(true)
                                    setUsername(e.target.value)
                                }}
                            />
                            <Error
                                text={
                                    isUsernameAvailable
                                        ? STRING_TABLE.FORMS.FIELDS.USERNAME.COMPLEXITY
                                        : STRING_TABLE.FORMS.FIELDS.USERNAME.IN_USE
                                }
                                isVisible={!isUsernameValid || !isUsernameAvailable}
                            />
                            <PasswordFormControl
                                password={password}
                                isError={!isPasswordValid}
                                onValueChange={e => {
                                    if (isValidPassword(e.target.value)) {
                                        setIsPasswordValid(true)
                                    }
                                    setPassword(e.target.value)
                                }}
                            />
                            <Error text={STRING_TABLE.FORMS.FIELDS.PASSWORD.COMPLEXITY} isVisible={!isPasswordValid} />
                            <Submit
                                isDisabled={loading}
                                text={loading ? 'Signing up' : 'Sign up'}
                                handleOnClick={() => {
                                    const passwordIsValid = isValidPassword(password)
                                    const usernameIsValid = isValidUsername(username)
                                    const emailIsValid = isValidEmail(email)
                                    if (!passwordIsValid) {
                                        setIsPasswordValid(false)
                                    }
                                    if (!usernameIsValid) {
                                        setIsUsernameValid(false)
                                    }
                                    if (!emailIsValid) {
                                        setIsEmailValid(false)
                                    }
                                    if (passwordIsValid && emailIsValid && usernameIsValid) {
                                        signUp({
                                            variables: {
                                                email,
                                                username,
                                                password,
                                            },
                                        })
                                    }
                                }}
                            />
                        </Form>
                        <Navigation
                            doubleLayout
                            firstLink={
                                <Link
                                    isDisabled={loading}
                                    routeTo={ROUTES.SIGN_IN}
                                    text={STRING_TABLE.PAGES.SIGN_UP.LINKS.SIGN_IN}
                                />
                            }
                        />
                    </Paper>
                </main>
            )}
        </Mutation>
    )
}

export default withStyles(styles)(SignUp)
