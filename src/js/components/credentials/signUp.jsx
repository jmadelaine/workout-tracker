import React, { useState } from 'react'
import { Mutation } from 'react-apollo'

import MUTATIONS from '../../database/mutations'
import { isValidPassword, passwordHint, isValidEmail, emailHint, isValidUsername, usernameHint } from '../../businessLogic/validation'

import { withStyles } from '@material-ui/core/styles'
import { CssBaseline, Grid, Avatar, Button, FormControl, Input, InputLabel, Paper, Typography, Link, LinearProgress } from '@material-ui/core'
import PersonIcon from '@material-ui/icons/Person'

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

const SignUp = props => {
    const { classes, email, setEmail, username, setUsername, showSignIn } = props
    const [password, setPassword] = useState('')
    const [isPasswordValid, setIsPasswordValid] = useState('true')
    const [isEmailValid, setIsEmailValid] = useState('true')
    const [isUsernameValid, setIsUsernameValid] = useState('true')
    const [isEmailAvailable, setIsEmailAvailable] = useState('true')
    const [isUsernameAvailable, setIsUsernameAvailable] = useState('true')
    return (
        <Mutation
            mutation={MUTATIONS.SIGN_UP}
            onError={err => {
                if (err.message.includes('email')) {
                    setIsEmailAvailable(false)
                }

                if (err.message.includes('username')) {
                    setIsUsernameAvailable(false)
                }
            }}
            onCompleted={data => {
                if (data.signUp) {
                    alert('signed up!!!')
                    // TODO: go to dashboard
                }
            }}
        >
            {(signUp, { loading }) => (
                <main className={classes.main}>
                    <CssBaseline />
                    <Paper className={classes.paper}>
                        {loading && <LinearProgress className={classes.loading} />}
                        <Avatar className={classes.avatar}>
                            <PersonIcon />
                        </Avatar>
                        <Typography component="h1" variant="h5">
                            Sign up
                        </Typography>
                        <form className={classes.form} onSubmit={e => e.preventDefault()} noValidate>
                            <FormControl error={!isEmailValid || !isEmailAvailable} margin="normal" required fullWidth>
                                <InputLabel htmlFor="email">Email</InputLabel>
                                <Input
                                    id="email"
                                    name="email"
                                    value={email}
                                    onChange={e => {
                                        if (isValidEmail(e.target.value)) {
                                            setIsEmailValid(true)
                                        }
                                        setIsEmailAvailable(true)
                                        setEmail(e.target.value)
                                    }}
                                    autoComplete="email"
                                    autoFocus
                                />
                            </FormControl>
                            {!isEmailValid && isEmailAvailable && (
                                <Typography color="error" variant="caption">
                                    {emailHint}
                                </Typography>
                            )}
                            {!isEmailAvailable && (
                                <Typography color="error" variant="caption">
                                    The email address is taken
                                </Typography>
                            )}
                            <FormControl error={!isUsernameValid || !isUsernameAvailable} margin="normal" required fullWidth>
                                <InputLabel htmlFor="username">Username</InputLabel>
                                <Input
                                    id="username"
                                    name="username"
                                    type="username"
                                    value={username}
                                    onChange={e => {
                                        if (isValidUsername(e.target.value)) {
                                            setIsUsernameValid(true)
                                        }
                                        setIsUsernameAvailable(true)
                                        setUsername(e.target.value)
                                    }}
                                />
                            </FormControl>
                            {!isUsernameValid && isUsernameAvailable && (
                                <Typography color="error" variant="caption">
                                    {usernameHint}
                                </Typography>
                            )}
                            {!isUsernameAvailable && (
                                <Typography color="error" variant="caption">
                                    The username is taken
                                </Typography>
                            )}

                            <FormControl error={!isPasswordValid} margin="normal" required fullWidth>
                                <InputLabel htmlFor="password">Password</InputLabel>
                                <Input
                                    id="password"
                                    name="password"
                                    type="password"
                                    value={password}
                                    onChange={e => {
                                        if (isValidPassword(e.target.value)) {
                                            setIsPasswordValid(true)
                                        }
                                        setPassword(e.target.value)
                                    }}
                                    autoComplete="current-password"
                                />
                                {!isPasswordValid && (
                                    <Typography color="error" variant="caption">
                                        {passwordHint}
                                    </Typography>
                                )}
                            </FormControl>
                            <Button
                                type="submit"
                                disabled={loading}
                                onClick={() => {
                                    const passwordIsValid = isValidPassword(password)
                                    const usernameIsValid = isValidUsername(username)
                                    const emailIsValid = isValidEmail(email)
                                    if (!passwordIsValid) {
                                        setIsPasswordValid(false)
                                    }
                                    if (!usernameIsValid) {
                                        setIsUsernameValid(false)
                                    }
                                    if (!emailIsValid) {
                                        setIsEmailValid(false)
                                    }
                                    if (passwordIsValid && emailIsValid && usernameIsValid) {
                                        signUp({ variables: { email, username, password } })
                                    }
                                }}
                                fullWidth
                                variant="contained"
                                color="primary"
                                className={classes.submit}
                            >
                                {loading ? 'Signing up' : 'Sign up'}
                            </Button>
                        </form>
                        <Grid container justify="space-between">
                            <Grid item>
                                <Link disabled={loading} component="button" variant="subtitle2" onClick={showSignIn} className={classes.link}>
                                    Sign in instead
                                </Link>
                            </Grid>
                        </Grid>
                    </Paper>
                </main>
            )}
        </Mutation>
    )
}

export default withStyles(styles)(SignUp)
