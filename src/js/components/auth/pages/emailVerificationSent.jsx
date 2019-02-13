import React from 'react'

import { withStyles } from '@material-ui/core/styles'
import { CssBaseline, Paper } from '@material-ui/core'
import VerifiedUserIcon from '@material-ui/icons/VerifiedUser'

import STRING_TABLE from '../../../stringTable'

import Icon from '../common/icon'
import Heading from '../common/heading'
import Message from '../common/message'
import Navigation from '../common/navigation'
import Link from '../common/link'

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

const EmailVerificationSent = props => {
    const { classes, email, showSignInPage, showEmailVerificationPage } = props
    return (
        <main className={classes.main}>
            <CssBaseline />
            <Paper className={classes.paper}>
                <Icon icon={<VerifiedUserIcon />} />
                <Heading text={STRING_TABLE.PAGES.EMAIL_VERIFICATION_SENT.HEADING} />
                <Message text={STRING_TABLE.PAGES.EMAIL_VERIFICATION_SENT.MESSAGE.replace('$email', email)} />
                <Navigation
                    doubleLayout
                    firstLink={
                        <Link
                            handleOnClick={showSignInPage}
                            text={STRING_TABLE.PAGES.EMAIL_VERIFICATION_SENT.LINKS.SIGN_IN}
                        />
                    }
                    secondLink={
                        <Link
                            handleOnClick={showEmailVerificationPage}
                            text={STRING_TABLE.PAGES.EMAIL_VERIFICATION_SENT.LINKS.EMAIL_VERIFICATION}
                        />
                    }
                />
            </Paper>
        </main>
    )
}

export default withStyles(styles)(EmailVerificationSent)
