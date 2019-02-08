import React, { useState } from 'react'
import { Mutation } from 'react-apollo'

import MUTATIONS from '../../database/mutations'
import STRING_TABLE from '../../stringTable'

import { withStyles } from '@material-ui/core/styles'
import {
    CssBaseline,
    Avatar,
    Button,
    Paper,
    Typography,
    LinearProgress,
} from '@material-ui/core'
import LockIcon from '@material-ui/icons/Lock'

import EmailFormControl from './formControls/emailFormControl'
import Heading from './common/heading'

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

const SendEmailVerification = props => {
    const { classes, email, showEmailVerificationSent } = props
    const [isEmailEntered, setIsEmailEntered] = useState('true')
    const [errorMessage, setErrorMessage] = useState('')

    const unknownError = STRING_TABLE.GENERIC.UNKNOWN_SUBMIT_ERROR
    const emailHint = STRING_TABLE.AUTHENTICATION.FILL_EMAIL_HINT

    return (
        <Mutation
            mutation={MUTATIONS.SEND_EMAIL_VERIFICATION_EMAIL}
            onError={err => {
                setErrorMessage(unknownError)
            }}
            onCompleted={data => {
                if (data.sendEmailVerificationEmail) {
                    showEmailVerificationSent()
                } else {
                    setErrorMessage(unknownError)
                }
            }}
        >
            {(sendEmailVerificationEmail, { loading }) => (
                <main className={classes.main}>
                    <CssBaseline />
                    <Paper className={classes.paper}>
                        {loading && (
                            <LinearProgress className={classes.loading} />
                        )}
                        <Avatar className={classes.avatar}>
                            <LockIcon />
                        </Avatar>
                        <Heading
                            heading={
                                STRING_TABLE.PAGES.EMAIL_VERIFICATION.HEADING
                            }
                        />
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
                                disabled={loading}
                                onClick={() => {
                                    if (email.length > 0) {
                                        setErrorMessage('')
                                        sendEmailVerificationEmail({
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
                                {loading ? 'Sending' : 'Send email'}
                            </Button>
                        </form>
                    </Paper>
                </main>
            )}
        </Mutation>
    )
}

export default withStyles(styles)(SendEmailVerification)
