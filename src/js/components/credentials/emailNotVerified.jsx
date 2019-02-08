import React from 'react'

import { withStyles } from '@material-ui/core/styles'
import {
    CssBaseline,
    Grid,
    Avatar,
    Paper,
    Typography,
    Link,
} from '@material-ui/core'
import VerifiedUserIcon from '@material-ui/icons/VerifiedUser'

import Heading from './common/heading'
import STRING_TABLE from '../../stringTable'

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

const EmailNotVerified = props => {
    const { classes, email, showSendEmailVerification } = props
    return (
        <main className={classes.main}>
            <CssBaseline />
            <Paper className={classes.paper}>
                <Avatar className={classes.avatar}>
                    <VerifiedUserIcon />
                </Avatar>
                <Heading
                    heading={STRING_TABLE.PAGES.EMAIL_NOT_VERIFIED.HEADING}
                />
                <Typography>
                    Email <strong>{email}</strong> has not been verified.
                </Typography>
                <Typography>
                    Check your inbox for the verification email and click the
                    link inside it to get started.
                </Typography>
                <Grid container justify="space-between">
                    <Grid item>
                        <Link
                            component="button"
                            variant="subtitle2"
                            onClick={showSendEmailVerification}
                            className={classes.link}
                        >
                            Email didn't arrive?
                        </Link>
                    </Grid>
                </Grid>
            </Paper>
        </main>
    )
}

export default withStyles(styles)(EmailNotVerified)
