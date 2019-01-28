import React, { useState } from 'react'
import { Mutation } from 'react-apollo'

import MUTATIONS from '../../database/mutations'
import { isValidPassword, passwordHint, isValidEmail, emailHint } from '../../businessLogic/validation'

import { withStyles } from '@material-ui/core/styles'
import { CssBaseline, Grid, Avatar, Button, FormControl, Input, InputLabel, Paper, Typography, Link, LinearProgress } from '@material-ui/core'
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

const SignIn = props => {
    const { classes, email, setEmail, showSignUp, showForgotPassword } = props
    const [password, setPassword] = useState('')
    const [isPasswordEntered, setIsPasswordEntered] = useState('true')
    const [isEmailEntered, setIsEmailEntered] = useState('true')
    const [isCorrectCreds, setIsCorrectCreds] = useState('true')
    return (
        <Mutation
            mutation={MUTATIONS.SIGN_IN}
            onCompleted={data => {
                setIsCorrectCreds(data.signIn)
                if (data.signIn) {
                    alert('signed in!!!')
                    // TODO: go to dashboard
                } else {
                    setIsCorrectCreds(false)
                }
            }}
        >
            {(signIn, { loading }) => (
                <main className={classes.main}>
                    <CssBaseline />
                    <Paper className={classes.paper}>
                        {loading && <LinearProgress className={classes.loading} />}
                        <Avatar className={classes.avatar}>
                            <LockIcon />
                        </Avatar>
                        <Typography component="h1" variant="h5">
                            Sign in
                        </Typography>
                        <form className={classes.form} onSubmit={e => e.preventDefault()} noValidate>
                            {!isCorrectCreds && (
                                <Typography color="error" variant="caption">
                                    The email or password was incorrect
                                </Typography>
                            )}
                            <FormControl error={!isEmailEntered || !isCorrectCreds} margin="normal" required fullWidth>
                                <InputLabel htmlFor="email">Email</InputLabel>
                                <Input
                                    id="email"
                                    name="email"
                                    value={email}
                                    onChange={e => {
                                        if (e.target.value.length > 0) {
                                            setIsEmailEntered(true)
                                            setIsCorrectCreds(true)
                                        }
                                        setEmail(e.target.value)
                                    }}
                                    autoComplete="email"
                                    autoFocus
                                />
                            </FormControl>
                            {!isEmailEntered && (
                                <Typography color="error" variant="caption">
                                    Enter your email address
                                </Typography>
                            )}
                            <FormControl error={!isPasswordEntered || !isCorrectCreds} margin="normal" required fullWidth>
                                <InputLabel htmlFor="password">Password</InputLabel>
                                <Input
                                    id="password"
                                    name="password"
                                    type="password"
                                    value={password}
                                    onChange={e => {
                                        if (e.target.value.length > 0) {
                                            setIsPasswordEntered(true)
                                            setIsCorrectCreds(true)
                                        }
                                        setPassword(e.target.value)
                                    }}
                                    autoComplete="current-password"
                                />
                                {!isPasswordEntered && (
                                    <Typography color="error" variant="caption">
                                        Enter your password
                                    </Typography>
                                )}
                            </FormControl>
                            <Button
                                type="submit"
                                disabled={loading}
                                onClick={() => {
                                    const passwordIsEntered = password.length > 0
                                    const emailIsEntered = email.length > 0
                                    if (!passwordIsEntered) {
                                        setIsPasswordEntered(false)
                                    }
                                    if (!emailIsEntered) {
                                        setIsEmailEntered(false)
                                    }
                                    if (passwordIsEntered && emailIsEntered) {
                                        signIn({ variables: { email, password } })
                                    }
                                }}
                                fullWidth
                                variant="contained"
                                color="primary"
                                className={classes.submit}
                            >
                                {loading ? 'Signing in' : 'Sign in'}
                            </Button>
                        </form>
                        <Grid container justify="space-between">
                            <Grid item>
                                <Link disabled={loading} component="button" variant="subtitle2" onClick={showSignUp} className={classes.link}>
                                    Sign up instead
                                </Link>
                            </Grid>
                            <Grid item>
                                <Link disabled={loading} component="button" variant="subtitle2" onClick={showForgotPassword} className={classes.link}>
                                    Forgot password?
                                </Link>
                            </Grid>
                        </Grid>
                    </Paper>
                </main>
            )}
        </Mutation>
    )
}

export default withStyles(styles)(SignIn)
