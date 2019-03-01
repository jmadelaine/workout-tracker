import React from 'react'
import { withStyles } from '@material-ui/core'
import VerifiedUserIcon from '@material-ui/icons/VerifiedUser'

import STRING_TABLE from '../../../stringTable'

import PageBase from '../shared/pageBase'
import PaperBase from '../shared/paperBase'
import Icon from '../shared/icon'
import Heading from '../shared/heading'
import Message from '../shared/message'
import Navigation from '../shared/navigation'
import Link from '../shared/link'

const styles = theme => ({})

const EmailNotVerified = props => {
    const { classes, showSignInPage, showEmailVerificationPage } = props

    return (
        <PageBase>
            <PaperBase>
                <Icon icon={<VerifiedUserIcon />} />
                <Heading text={STRING_TABLE.PAGES.EMAIL_NOT_VERIFIED.HEADING} />
                <Message text={STRING_TABLE.PAGES.EMAIL_NOT_VERIFIED.MESSAGE} />
                <Navigation
                    doubleLayout
                    firstLink={
                        <Link
                            handleOnClick={showSignInPage}
                            text={STRING_TABLE.PAGES.EMAIL_NOT_VERIFIED.LINKS.SIGN_IN}
                        />
                    }
                    secondLink={
                        <Link
                            handleOnClick={showEmailVerificationPage}
                            text={STRING_TABLE.PAGES.EMAIL_NOT_VERIFIED.LINKS.EMAIL_VERIFICATION}
                        />
                    }
                />
            </PaperBase>
        </PageBase>
    )
}

export default withStyles(styles)(EmailNotVerified)
