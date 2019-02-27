import React, { useState } from 'react'
import { Mutation } from 'react-apollo'

import { CssBaseline, Paper, withStyles } from '@material-ui/core'
import LockIcon from '@material-ui/icons/Lock'

import MUTATIONS from '../../../database/mutations'
import STRING_TABLE from '../../../stringTable'

import Loading from '../shared/loading'
import Icon from '../shared/icon'
import Heading from '../shared/heading'
import Message from '../shared/message'
import Form from '../../shared/form'
import Error from '../../shared/error'
import EmailFormControl from '../formControls/emailFormControl'
import Submit from '../shared/submit'
import Navigation from '../shared/navigation'
import Link from '../shared/link'
import { ROUTES } from '../../../routes'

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

const ForgotPassword = props => {
    const { classes, email, setEmail, showSignInPage } = props
    const [isEmailEntered, setIsEmailEntered] = useState('true')
    const [errorMessage, setErrorMessage] = useState('')

    return (
        <Mutation
            mutation={MUTATIONS.SEND_FORGOT_PASSWORD_EMAIL}
            onError={err => {
                setErrorMessage(STRING_TABLE.FORMS.ERRORS.SUBMIT)
            }}
            onCompleted={data => {
                if (data.forgotPasswordEmailSent) {
                    setErrorMessage('')
                    // TODO redirect to 'email sent' page
                } else {
                    setErrorMessage(STRING_TABLE.FORMS.ERRORS.SUBMIT)
                }
            }}
        >
            {(sendResetEmail, { loading }) => (
                <main className={classes.main}>
                    <CssBaseline />
                    <Paper className={classes.paper}>
                        <Loading isVisible={loading} />
                        <Icon icon={<LockIcon />} />
                        <Heading text={STRING_TABLE.PAGES.FORGOT_PASSWORD.HEADING} />
                        <Message text={STRING_TABLE.PAGES.FORGOT_PASSWORD.MESSAGE} />
                        <Form>
                            <Error text={errorMessage} isVisible={errorMessage !== ''} />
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
                            <Error text={STRING_TABLE.FORMS.FIELDS.EMAIL.EMPTY_FIELD} isVisible={!isEmailEntered} />
                            <Submit
                                isDisabled={loading}
                                text={loading ? 'Sending' : 'Send reset email'}
                                handleOnClick={() => {
                                    if (email.length > 0) {
                                        setErrorMessage('')
                                        sendResetEmail({
                                            variables: { email },
                                        })
                                    } else {
                                        setIsEmailEntered(false)
                                    }
                                }}
                            />
                        </Form>
                        <Navigation
                            doubleLayout
                            firstLink={
                                <Link
                                    isDisabled={loading}
                                    handleOnClick={showSignInPage}
                                    text={STRING_TABLE.PAGES.FORGOT_PASSWORD.LINKS.SIGN_IN}
                                />
                            }
                        />
                    </Paper>
                </main>
            )}
        </Mutation>
    )
}

export default withStyles(styles)(ForgotPassword)
