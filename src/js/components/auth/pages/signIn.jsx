import React, { useState } from 'react'
import { Mutation } from 'react-apollo'
import { Redirect } from 'react-router-dom'

import { CssBaseline, Paper, withStyles } from '@material-ui/core'
import LockIcon from '@material-ui/icons/Lock'

import MUTATIONS from '../../../database/mutations'
import STRING_TABLE from '../../../stringTable'
import { ROUTES } from '../../../routes'

import Loading from '../shared/loading'
import Icon from '../shared/icon'
import Heading from '../shared/heading'
import Form from '../../shared/form'
import Error from '../../shared/error'
import PasswordFormControl from '../formControls/passwordFormControl'
import EmailFormControl from '../formControls/emailFormControl'
import Submit from '../shared/submit'
import Navigation from '../shared/navigation'
import Link from '../shared/link'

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

const SignIn = props => {
    const { classes, store, email, setEmail, showSignUpPage, showForgotPasswordPage, showEmailNotVerifiedPage } = props
    const { setIsUserAuthenticated } = store
    const [password, setPassword] = useState('')
    const [isPasswordEntered, setIsPasswordEntered] = useState('true')
    const [isEmailEntered, setIsEmailEntered] = useState('true')
    const [errorMessage, setErrorMessage] = useState('')

    return (
        <Mutation
            mutation={MUTATIONS.SIGN_IN}
            onError={err => {
                if (err.message.includes('verified')) {
                    showEmailNotVerifiedPage()
                }
                if (err.message.includes('credentials')) {
                    setErrorMessage(STRING_TABLE.FORMS.ERRORS.CREDENTIALS)
                } else if (err.message.includes('deactivated')) {
                    setErrorMessage(STRING_TABLE.FORMS.ERRORS.USER_DEACTIVATED)
                } else if (err.message.includes('locked')) {
                    setErrorMessage(STRING_TABLE.FORMS.ERRORS.USER_LOCKED)
                } else {
                    setErrorMessage(STRING_TABLE.FORMS.ERRORS.SUBMIT)
                }
            }}
            onCompleted={data => {
                if (data.signIn) {
                    setIsUserAuthenticated(true)
                } else {
                    setErrorMessage(STRING_TABLE.FORMS.ERRORS.SUBMIT)
                }
            }}
        >
            {(signIn, { loading }) => (
                <main className={classes.main}>
                    <CssBaseline />
                    <Paper className={classes.paper}>
                        <Loading isVisible={loading} />
                        <Icon icon={<LockIcon />} />
                        <Heading text={STRING_TABLE.PAGES.SIGN_IN.HEADING} />
                        <Form>
                            <Error text={errorMessage} isVisible={errorMessage !== ''} />
                            <EmailFormControl
                                email={email}
                                isError={
                                    !isEmailEntered ||
                                    (errorMessage !== '' && errorMessage !== STRING_TABLE.FORMS.ERRORS.SUBMIT)
                                }
                                onValueChange={e => {
                                    if (e.target.value.length > 0) {
                                        setIsEmailEntered(true)
                                    }
                                    setEmail(e.target.value)
                                }}
                            />
                            <Error text={STRING_TABLE.FORMS.FIELDS.EMAIL.EMPTY_FIELD} isVisible={!isEmailEntered} />
                            <PasswordFormControl
                                password={password}
                                isError={
                                    !isPasswordEntered ||
                                    (errorMessage !== '' && errorMessage !== STRING_TABLE.FORMS.ERRORS.SUBMIT)
                                }
                                onValueChange={e => {
                                    if (e.target.value.length > 0) {
                                        setIsPasswordEntered(true)
                                    }
                                    setPassword(e.target.value)
                                }}
                            />
                            <Error
                                text={STRING_TABLE.FORMS.FIELDS.PASSWORD.EMPTY_FIELD}
                                isVisible={!isPasswordEntered}
                            />
                            <Submit
                                isDisabled={loading}
                                text={loading ? 'Signing in' : 'Sign in'}
                                handleOnClick={() => {
                                    const passwordIsEntered = password.length > 0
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
                            />
                        </Form>
                        <Navigation
                            doubleLayout
                            firstLink={
                                <Link
                                    isDisabled={loading}
                                    handleOnClick={showSignUpPage}
                                    text={STRING_TABLE.PAGES.SIGN_IN.LINKS.SIGN_UP}
                                />
                            }
                            secondLink={
                                <Link
                                    isDisabled={loading}
                                    handleOnClick={showForgotPasswordPage}
                                    text={STRING_TABLE.PAGES.SIGN_IN.LINKS.FORGOT_PASSWORD}
                                />
                            }
                        />
                    </Paper>
                </main>
            )}
        </Mutation>
    )
}

export default withStyles(styles)(SignIn)
