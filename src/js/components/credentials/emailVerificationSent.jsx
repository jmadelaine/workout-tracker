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

const EmailVerificationSent = props => {
    const { classes, email, showSendEmailVerification } = props
    return (
        <main className={classes.main}>
            <CssBaseline />
            <Paper className={classes.paper}>
                <Avatar className={classes.avatar}>
                    <VerifiedUserIcon />
                </Avatar>
                <Typography component="h1" variant="h5">
                    Verify your email
                </Typography>
                <Typography>
                    A verification email was sent to <strong>{email}</strong>.
                </Typography>
                <Typography>
                    Click the link in the email to get started.
                </Typography>
                <Grid container justify="space-between">
                    <Grid item>
                        <Link
                            component="button"
                            variant="subtitle2"
                            onClick={showSendEmailVerification}
                            className={classes.link}
                        >
                            Email didn't arrive or wrong email?
                        </Link>
                    </Grid>
                </Grid>
            </Paper>
        </main>
    )
}

export default withStyles(styles)(EmailVerificationSent)
