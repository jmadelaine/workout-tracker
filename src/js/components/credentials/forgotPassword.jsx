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

const ForgotPassword = props => {
    const { classes, email, setEmail, showSignInPage } = props
    const [isEmailEntered, setIsEmailEntered] = useState('true')
    const [errorMessage, setErrorMessage] = useState('')
    const [isEmailSent, setIsEmailSent] = useState(false)

    const unknownError = STRING_TABLE.GENERIC.UNKNOWN_SUBMIT_ERROR
    const emailHint = STRING_TABLE.AUTHENTICATION.FILL_EMAIL_HINT
    const sentEmailHint = STRING_TABLE.AUTHENTICATION.SENT_FORGOT_PASSWORD_EMAIL

    return (
        <Mutation
            mutation={MUTATIONS.SEND_FORGOT_PASSWORD_EMAIL}
            onError={err => {
                setErrorMessage(unknownError)
            }}
            onCompleted={data => {
                if (data.forgotPasswordEmailSent) {
                    setErrorMessage('')
                    setIsEmailSent(true)
                } else {
                    setErrorMessage('unknown')
                }
            }}
        >
            {(sendResetEmail, { loading }) => (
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
                            Forgot password
                        </Typography>
                        <form
                            className={classes.form}
                            onSubmit={e => e.preventDefault()}
                            noValidate
                        >
                            {errorMessage !== '' && (
                                <Typography color="error" variant="caption">
                                    {errorMessage}
                                </Typography>
                            )}
                            <EmailFormControl
                                email={email}
                                isError={!isEmailEntered}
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
                            <Button
                                type="submit"
                                disabled={loading || isEmailSent}
                                onClick={() => {
                                    if (email.length > 0) {
                                        setErrorMessage('')
                                        sendResetEmail({
                                            variables: { email },
                                        })
                                    } else {
                                        setIsEmailEntered(false)
                                    }
                                }}
                                fullWidth
                                variant="contained"
                                color="primary"
                                className={classes.submit}
                            >
                                {loading
                                    ? 'Sending'
                                    : isEmailSent
                                    ? 'Sent'
                                    : 'Send reset email'}
                            </Button>
                        </form>
                        <Grid container justify="space-between">
                            <Grid item>
                                <Link
                                    disabled={loading}
                                    component="button"
                                    onClick={showSignInPage}
                                    variant="subtitle2"
                                    className={classes.link}
                                >
                                    Back to sign in
                                </Link>
                            </Grid>
                        </Grid>
                    </Paper>
                </main>
            )}
        </Mutation>
    )
}

export default withStyles(styles)(ForgotPassword)
