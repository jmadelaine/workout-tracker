import React from 'react'
import { withStyles } from '@material-ui/core/styles'
import { CssBaseline, Grid, Avatar, Button, FormControl, Input, InputLabel, Paper, Typography, Link } from '@material-ui/core'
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
        padding: `${theme.spacing.unit * 2}px ${theme.spacing.unit * 3}px ${theme.spacing.unit * 3}px`,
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

const SignIn = props => {
    const { classes, onSignIn, showSignUp, showForgotPassword } = props
    return (
        <main className={classes.main}>
            <CssBaseline />
            <Paper className={classes.paper}>
                <Avatar className={classes.avatar}>
                    <LockIcon />
                </Avatar>
                <Typography component="h1" variant="h5">
                    Sign in
                </Typography>
                <form className={classes.form}>
                    <FormControl margin="normal" required fullWidth>
                        <InputLabel htmlFor="email">Email</InputLabel>
                        <Input id="email" name="email" autoComplete="email" autoFocus />
                    </FormControl>
                    <FormControl margin="normal" required fullWidth>
                        <InputLabel htmlFor="password">Password</InputLabel>
                        <Input name="password" type="password" id="password" autoComplete="current-password" />
                    </FormControl>
                    <Button type="submit" onClick={onSignIn} fullWidth variant="contained" color="primary" className={classes.submit}>
                        Sign in
                    </Button>
                </form>
                <Grid container justify="space-between">
                    <Grid item>
                        <Link component="button" variant="subtitle2" onClick={showSignUp}>
                            Sign up instead
                        </Link>
                    </Grid>
                    <Grid item>
                        <Link component="button" variant="subtitle2" onClick={showForgotPassword}>
                            Forgot password?
                        </Link>
                    </Grid>
                </Grid>
            </Paper>
        </main>
    )
}

export default withStyles(styles)(SignIn)
