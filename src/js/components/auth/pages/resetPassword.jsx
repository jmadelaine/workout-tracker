import React, { useState } from 'react'
import { Query, Mutation } from 'react-apollo'
import { withRouter, Redirect } from 'react-router-dom'
import queryString from 'query-string'

import { CssBaseline, Paper, withStyles } from '@material-ui/core'
import LockIcon from '@material-ui/icons/Lock'

import QUERIES from '../../../database/queries'
import STRING_TABLE from '../../../stringTable'

import { isValidPassword } from '../../../businessLogic/validation'

import Loading from '../shared/loading'
import Icon from '../shared/icon'
import Heading from '../shared/heading'
import Message from '../shared/message'
import Form from '../../shared/form'
import Error from '../../shared/error'
import PasswordFormControl from '../formControls/passwordFormControl'
import Submit from '../shared/submit'
import MUTATIONS from '../../../database/mutations'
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

const ChangePassword = props => {
    const { classes, location } = props
    const [password, setPassword] = useState('')
    const [isPasswordValid, setIsPasswordValid] = useState(true)
    const passwordResetToken = queryString.parse(location.search).resetToken

    return (
        <Query query={QUERIES.VALIDATE_PASSWORD_RESET_TOKEN} variables={{ passwordResetToken }}>
            {({ loading, data, error }) => {
                if (loading) {
                    return 'LOADING...' // TODO: better loading thing here, linear bar?
                }
                if (error) {
                    return <Redirect to={ROUTES.SIGN_IN} />
                }
                if (data.isPasswordResetTokenValid) {
                    return (
                        <Mutation
                            mutation={MUTATIONS.RESET_PASSWORD}
                            onError={err => setIsUnknownError(true)}
                            onCompleted={data => {
                                if (data.resetPassword) {
                                    // TODO: show password reset success window
                                } else {
                                    // show error message?? or should we divert away from page to prevent spamming submit
                                }
                            }}
                        >
                            {(resetPassword, { loading }) => (
                                <main className={classes.main}>
                                    <CssBaseline />
                                    <Paper className={classes.paper}>
                                        <Loading isVisible={loading} />
                                        <Icon icon={<LockIcon />} />
                                        <Heading text={STRING_TABLE.PAGES.RESET_PASSWORD.HEADING} />
                                        <Message text={STRING_TABLE.PAGES.RESET_PASSWORD.MESSAGE} />
                                        <Form>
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
                                            <Error
                                                text={STRING_TABLE.FORMS.FIELDS.PASSWORD.COMPLEXITY}
                                                isVisible={!isPasswordValid}
                                            />
                                            <Submit
                                                isDisabled={loading}
                                                text={'Reset Password'}
                                                handleOnClick={() => {
                                                    const passwordIsValid = isValidPassword(password)
                                                    if (passwordIsValid) {
                                                        resetPassword({
                                                            variables: {
                                                                password,
                                                            },
                                                        })
                                                    } else {
                                                        setIsPasswordValid(false)
                                                    }
                                                }}
                                            />
                                        </Form>
                                    </Paper>
                                </main>
                            )}
                        </Mutation>
                    )
                } else {
                    return <Redirect to="/signin" />
                }
            }}
        </Query>
    )
}

export default withRouter(withStyles(styles)(ChangePassword))
