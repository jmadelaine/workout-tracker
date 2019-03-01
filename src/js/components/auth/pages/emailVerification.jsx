import React, { useState } from 'react'
import { Mutation } from 'react-apollo'

import MUTATIONS from '../../../database/mutations'
import STRING_TABLE from '../../../stringTable'

import { withStyles } from '@material-ui/core'
import LockIcon from '@material-ui/icons/Lock'

import PageBase from '../shared/pageBase'
import PaperBase from '../shared/paperBase'
import Loading from '../shared/loading'
import Icon from '../shared/icon'
import Heading from '../shared/heading'
import Form from '../../shared/form'
import Error from '../../shared/error'
import EmailFormControl from '../formControls/emailFormControl'
import Submit from '../shared/submit'
import Navigation from '../shared/navigation'
import Link from '../shared/link'

const styles = theme => ({})

const SendEmailVerification = props => {
    const { classes, email, showSignInPage, showEmailVerificationSentPage } = props
    const [isEmailEntered, setIsEmailEntered] = useState('true')
    const [errorMessage, setErrorMessage] = useState('')

    return (
        <Mutation
            mutation={MUTATIONS.SEND_EMAIL_VERIFICATION_EMAIL}
            onError={err => {
                setErrorMessage(unknownError)
            }}
            onCompleted={data => {
                if (data.sendEmailVerificationEmail) {
                    showEmailVerificationSentPage()
                } else {
                    setErrorMessage(unknownError)
                }
            }}
        >
            {(sendEmailVerificationEmail, { loading }) => (
                <PageBase>
                    <PaperBase>
                        <Loading isVisible={loading} />
                        <Icon icon={<LockIcon />} />
                        <Heading text={STRING_TABLE.PAGES.EMAIL_VERIFICATION.HEADING} />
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
                                text={loading ? 'Sending' : 'Send email'}
                                handleOnClick={() => {
                                    if (email.length > 0) {
                                        setErrorMessage('')
                                        sendEmailVerificationEmail({
                                            variables: { email },
                                        })
                                    } else {
                                        setIsEmailEntered(false)
                                    }
                                }}
                            />
                        </Form>
                        <Navigation
                            firstLink={
                                <Link
                                    isDisabled={loading}
                                    handleOnClick={showSignInPage}
                                    text={STRING_TABLE.PAGES.EMAIL_VERIFICATION.LINKS.SIGN_IN}
                                />
                            }
                        />
                    </PaperBase>
                </PageBase>
            )}
        </Mutation>
    )
}

export default withStyles(styles)(SendEmailVerification)
