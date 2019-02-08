import React, { useState } from 'react'
import { Mutation } from 'react-apollo'
import { Link as RouterLink } from 'react-router-dom'

import MUTATIONS from '../../database/mutations'
import STRING_TABLE from '../../stringTable'
import ROUTES from '../../routes'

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
import LockIcon from '@material-ui/icons/Lock'

import PasswordFormControl from './formControls/passwordFormControl'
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

const SignIn = props => {
    const { classes, email, setEmail, showForgotPasswordPage } = props
    const [password, setPassword] = useState('')
    const [isPasswordEntered, setIsPasswordEntered] = useState('true')
    const [isEmailEntered, setIsEmailEntered] = useState('true')
    const [errorMessage, setErrorMessage] = useState('')

    const credsError = STRING_TABLE.AUTHENTICATION.INCORRECT_SIGN_IN_CREDS
    const deactivatedError = STRING_TABLE.AUTHENTICATION.USER_IS_DEACTIVATED
    const lockedError = STRING_TABLE.AUTHENTICATION.USER_IS_LOCKED_OUT
    const unknownError = STRING_TABLE.GENERIC.UNKNOWN_SUBMIT_ERROR
    const emailHint = STRING_TABLE.AUTHENTICATION.FILL_EMAIL_HINT
    const passwordHint = STRING_TABLE.AUTHENTICATION.FILL_PASSWORD_HINT
    const unlockUserHint = STRING_TABLE.AUTHENTICATION.UNLOCK_USER_HINT

    return (
        <Mutation
            mutation={MUTATIONS.SIGN_IN}
            onError={err => {
                if (err.message.includes('credentials')) {
                    setErrorMessage(credsError)
                } else if (err.message.includes('deactivated')) {
                    setErrorMessage(deactivatedError)
                } else if (err.message.includes('locked')) {
                    setErrorMessage(lockedError)
                } else {
                    setErrorMessage(unknownError)
                }
            }}
            onCompleted={data => {
                if (data.signIn) {
                    setErrorMessage('')
                    alert('signed in!!!')
                    // TODO: go to dashboard
                } else {
                    setErrorMessage('unknown')
                }
            }}
        >
            {(signIn, { loading }) => (
                <main className={classes.main}>
                    <CssBaseline />
                    <Paper className={classes.paper}>
                        {loading && (
                            <LinearProgress className={classes.loading} />
                        )}
                        <Avatar className={classes.avatar}>
                            <LockIcon />
                        </Avatar>
                        <Typography component="h1" variant="h5">
                            Sign in
                        </Typography>
                        <form
                            className={classes.form}
                            onSubmit={e => e.preventDefault()}
                            noValidate
                        >
                            {errorMessage !== '' && (
                                <Typography color="error" variant="caption">
                                    {`${errorMessage}. ${unlockUserHint}`}
                                </Typography>
                            )}
                            <EmailFormControl
                                email={email}
                                isError={
                                    !isEmailEntered ||
                                    (errorMessage !== '' &&
                                        errorMessage !== unknownError)
                                }
                                onValueChange={e => {
                                    if (e.target.value.length > 0) {
                                        setIsEmailEntered(true)
                                    }
                                    setEmail(e.target.value)
                                }}
                            />
                            {!isEmailEntered && (
                                <Typography color="error" variant="caption">
                                    {emailHint}
                                </Typography>
                            )}
                            <PasswordFormControl
                                password={password}
                                isError={
                                    !isPasswordEntered ||
                                    (errorMessage !== '' &&
                                        errorMessage !== unknownError)
                                }
                                onValueChange={e => {
                                    if (e.target.value.length > 0) {
                                        setIsPasswordEntered(true)
                                    }
                                    setPassword(e.target.value)
                                }}
                            />
                            {!isPasswordEntered && (
                                <Typography color="error" variant="caption">
                                    {passwordHint}
                                </Typography>
                            )}
                            <Button
                                type="submit"
                                disabled={loading}
                                onClick={() => {
                                    const passwordIsEntered =
                                        password.length > 0
                                    const emailIsEntered = email.length > 0
                                    if (!passwordIsEntered) {
                                        setIsPasswordEntered(false)
                                    }
                                    if (!emailIsEntered) {
                                        setIsEmailEntered(false)
                                    }
                                    if (passwordIsEntered && emailIsEntered) {
                                        setErrorMessage('')
                                        signIn({
                                            variables: { email, password },
                                        })
                                    }
                                }}
                                fullWidth
                                variant="contained"
                                color="primary"
                                className={classes.submit}
                            >
                                {loading ? 'Signing in' : 'Sign in'}
                            </Button>
                        </form>
                        <Grid container justify="space-between">
                            <Grid item>
                                <Link
                                    disabled={loading}
                                    component={RouterLink}
                                    to={ROUTES.SIGN_UP}
                                    variant="subtitle2"
                                    className={classes.link}
                                >
                                    Sign up instead
                                </Link>
                            </Grid>
                            <Grid item>
                                <Link
                                    disabled={loading}
                                    component="button"
                                    onClick={showForgotPasswordPage}
                                    variant="subtitle2"
                                    className={classes.link}
                                >
                                    Forgot password?
                                </Link>
                            </Grid>
                        </Grid>
                    </Paper>
                </main>
            )}
        </Mutation>
    )
}

export default withStyles(styles)(SignIn)
