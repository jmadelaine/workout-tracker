import React from 'react'
import { Query } from 'react-apollo'
import { withRouter, Redirect } from 'react-router-dom'
import queryString from 'query-string'

import QUERIES from '../../database/queries'

import { withStyles } from '@material-ui/core/styles'
import {
    CssBaseline,
    Avatar,
    Button,
    FormControl,
    Input,
    InputLabel,
    Paper,
    Typography,
} from '@material-ui/core'
import LockIcon from '@material-ui/icons/Lock'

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
})

const ChangePassword = props => {
    const { classes, location } = props
    const passwordResetToken = queryString.parse(location.search).resetToken

    if (passwordResetToken == null) {
        // redirect to signin
    } else {
        // validate token
    }

    return (
        <Query
            query={QUERIES.VALIDATE_PASSWORD_RESET_TOKEN}
            variables={{ passwordResetToken }}
        >
            {({ loading, data, error }) => {
                if (loading) {
                    return 'LOADING...'
                }
                if (error) {
                    return <Redirect to="/signin" />
                }
                if (data.isPasswordResetTokenValid) {
                    return (
                        <main className={classes.main}>
                            <CssBaseline />
                            <Paper className={classes.paper}>
                                <Avatar className={classes.avatar}>
                                    <LockIcon />
                                </Avatar>
                                <Typography component="h1" variant="h5">
                                    Reset password
                                </Typography>
                                <form className={classes.form}>
                                    <FormControl
                                        margin="normal"
                                        required
                                        fullWidth
                                    >
                                        <InputLabel htmlFor="password">
                                            New password
                                        </InputLabel>
                                        <Input
                                            name="newPassword"
                                            type="password"
                                            id="newPassword"
                                            autoFocus
                                        />
                                    </FormControl>
                                    <FormControl
                                        margin="normal"
                                        required
                                        fullWidth
                                    >
                                        <InputLabel htmlFor="password">
                                            Confirm new password
                                        </InputLabel>
                                        <Input
                                            name="confirmNewPassword"
                                            type="password"
                                            id="confirmNewPassword"
                                        />
                                    </FormControl>
                                    <Button
                                        type="submit"
                                        fullWidth
                                        variant="contained"
                                        color="primary"
                                        className={classes.submit}
                                    >
                                        RESET PASSWORD
                                    </Button>
                                </form>
                            </Paper>
                        </main>
                    )
                } else {
                    return <Redirect to="/signin" />
                }
            }}
        </Query>
    )
}

export default withRouter(withStyles(styles)(ChangePassword))
