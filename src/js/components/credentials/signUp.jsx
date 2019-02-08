import React, { useState } from 'react'
import { Mutation } from 'react-apollo'
import { Link as RouterLink } from 'react-router-dom'

import MUTATIONS from '../../database/mutations'
import STRING_TABLE from '../../stringTable'
import ROUTES from '../../routes'

import {
    isValidPassword,
    isValidEmail,
    isValidUsername,
} from '../../businessLogic/validation'

import { withStyles } from '@material-ui/core/styles'
import {
    CssBaseline,
    Grid,
    Avatar,
    Button,
    Paper,
    Typography,
    Link,
    LinearProgress,
} from '@material-ui/core'
import PersonIcon from '@material-ui/icons/Person'

import PasswordFormControl from './formControls/passwordFormControl'
import UsernameFormControl from './formControls/usernameFormControl'
import EmailFormControl from './formControls/emailFormControl'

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
        padding: `${theme.spacing.unit * 2}px ${theme.spacing.unit *
            3}px ${theme.spacing.unit * 3}px`,
    },
    avatar: {
        margin: theme.spacing.unit,
        backgroundColor: theme.palette.primary.main,
    },
    form: {
        width: '100%', // Fix IE 11 issue.
        marginTop: theme.spacing.unit,
    },
    submit: {
        marginTop: theme.spacing.unit * 3,
        marginBottom: theme.spacing.unit * 2,
    },
    loading: {
        borderTopLeftRadius: '8px',
        borderTopRightRadius: '8px',
        width: 400,
        height: 4,
        marginTop: `-${theme.spacing.unit * 2}px`,
        marginBottom: '12px',
    },
    link: {
        borderRadius: '4px',
        padding: '0 4px',
        '&:focus': {
            backgroundColor: theme.palette.grey[200],
        },
    },
})

const SignUp = props => {
    const {
        classes,
        email,
        setEmail,
        username,
        setUsername,
        showEmailVerificationSent,
    } = props
    const [password, setPassword] = useState('')
    const [isPasswordValid, setIsPasswordValid] = useState(true)
    const [isEmailValid, setIsEmailValid] = useState(true)
    const [isUsernameValid, setIsUsernameValid] = useState(true)
    const [isEmailAvailable, setIsEmailAvailable] = useState(true)
    const [isUsernameAvailable, setIsUsernameAvailable] = useState(true)
    const [isUnknownError, setIsUnknownError] = useState(false)

    const emailUnavailableErrorMessage =
        STRING_TABLE.AUTHENTICATION.EMAIL_IN_USE
    const usernameUnavailableErrorMessage =
        STRING_TABLE.AUTHENTICATION.USERNAME_IN_USE
    const unknownErrorMessage = STRING_TABLE.GENERIC.UNKNOWN_SUBMIT_ERROR
    const emailHint = STRING_TABLE.AUTHENTICATION.SET_EMAIL_HINT
    const usernameHint = STRING_TABLE.AUTHENTICATION.SET_USERNAME_HINT
    const passwordHint = STRING_TABLE.AUTHENTICATION.SET_PASSWORD_HINT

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
                        {loading && (
                            <LinearProgress className={classes.loading} />
                        )}
                        <Avatar className={classes.avatar}>
                            <PersonIcon />
                        </Avatar>
                        <Typography component="h1" variant="h5">
                            {STRING_TABLE.PAGES.SIGN_UP.HEADING}
                        </Typography>
                        <form
                            className={classes.form}
                            onSubmit={e => e.preventDefault()}
                            noValidate
                        >
                            {isUnknownError && (
                                <Typography color="error" variant="caption">
                                    {unknownErrorMessage}
                                </Typography>
                            )}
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
                            {(!isEmailValid || !isEmailAvailable) && (
                                <Typography color="error" variant="caption">
                                    {isEmailAvailable
                                        ? emailHint
                                        : emailUnavailableErrorMessage}
                                </Typography>
                            )}
                            <UsernameFormControl
                                username={username}
                                isError={
                                    !isUsernameValid || !isUsernameAvailable
                                }
                                onValueChange={e => {
                                    if (isValidUsername(e.target.value)) {
                                        setIsUsernameValid(true)
                                    }
                                    setIsUsernameAvailable(true)
                                    setUsername(e.target.value)
                                }}
                            />
                            {(!isUsernameValid || !isUsernameAvailable) && (
                                <Typography color="error" variant="caption">
                                    {isUsernameAvailable
                                        ? usernameHint
                                        : usernameUnavailableErrorMessage}
                                </Typography>
                            )}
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
                            {!isPasswordValid && (
                                <Typography color="error" variant="caption">
                                    {passwordHint}
                                </Typography>
                            )}
                            <Button
                                type="submit"
                                disabled={loading}
                                onClick={() => {
                                    const passwordIsValid = isValidPassword(
                                        password
                                    )
                                    const usernameIsValid = isValidUsername(
                                        username
                                    )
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
                                    if (
                                        passwordIsValid &&
                                        emailIsValid &&
                                        usernameIsValid
                                    ) {
                                        signUp({
                                            variables: {
                                                email,
                                                username,
                                                password,
                                            },
                                        })
                                    }
                                }}
                                fullWidth
                                variant="contained"
                                color="primary"
                                className={classes.submit}
                            >
                                {loading ? 'Signing up' : 'Sign up'}
                            </Button>
                        </form>
                        <Grid container justify="space-between">
                            <Grid item>
                                <Link
                                    disabled={loading}
                                    component={RouterLink}
                                    to={ROUTES.SIGN_IN}
                                    variant="subtitle2"
                                    className={classes.link}
                                >
                                    Sign in instead
                                </Link>
                            </Grid>
                        </Grid>
                    </Paper>
                </main>
            )}
        </Mutation>
    )
}

export default withStyles(styles)(SignUp)
