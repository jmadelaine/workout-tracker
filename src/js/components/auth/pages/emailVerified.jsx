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
import { ROUTES } from '../../../routes'

const styles = theme => ({})

const EmailVerified = props => {
    const { classes, showSignInPage } = props

    return (
        <PageBase>
            <PaperBase>
                <Icon icon={<VerifiedUserIcon />} />
                <Heading text={STRING_TABLE.PAGES.EMAIL_VERIFIED.HEADING} />
                <Message text={STRING_TABLE.PAGES.EMAIL_VERIFIED.MESSAGE} />
                <Navigation
                    firstLink={<Link routeTo={ROUTES.SIGN_IN} text={STRING_TABLE.PAGES.EMAIL_VERIFIED.LINKS.SIGN_IN} />}
                />
            </PaperBase>
        </PageBase>
    )
}

export default withStyles(styles)(EmailVerified)
