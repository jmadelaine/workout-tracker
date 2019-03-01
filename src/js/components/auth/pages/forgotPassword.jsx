import React, { useState } from 'react'
import { Mutation } from 'react-apollo'

import { withStyles } from '@material-ui/core'
import LockIcon from '@material-ui/icons/Lock'

import MUTATIONS from '../../../database/mutations'
import STRING_TABLE from '../../../stringTable'

import PageBase from '../shared/pageBase'
import PaperBase from '../shared/paperBase'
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

const styles = theme => ({})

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
                <PageBase>
                    <PaperBase>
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
                    </PaperBase>
                </PageBase>
            )}
        </Mutation>
    )
}

export default withStyles(styles)(ForgotPassword)
