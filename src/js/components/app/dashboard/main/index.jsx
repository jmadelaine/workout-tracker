import React, { useState, Fragment } from 'react'
import { Mutation } from 'react-apollo'

import { CssBaseline, IconButton, withStyles, Typography, ClickAwayListener, Menu, MenuItem } from '@material-ui/core'
import MenuIcon from '@material-ui/icons/Menu'
import PersonIcon from '@material-ui/icons/Person'

import TopBar from '../../common/topBar'
import Loading from '../../common/loading'

import STRING_TABLE from '../../../../stringTable'
import MUTATIONS from '../../../../database/mutations'

const styles = theme => ({
    root: {
        display: 'flex',
    },
    main: {
        flexGrow: 1,
        maxWidth: '100%',
    },
    topBarSpacer: theme.mixins.toolbar,
    addButton: {
        width: `calc(100% - ${theme.spacing.unit * 2}px)`,
        margin: `${theme.spacing.unit}px`,
    },
    fab: {
        position: 'fixed',
        left: `calc(50% - ${theme.spacing.unit * 3.5}px)`,
        bottom: `${theme.spacing.unit * 4}px`,
    },
})

const DashboardPage = props => {
    const { classes, store } = props
    const { setIsUserAuthenticated } = store
    const [mainMenuAnchorEl, setMainMenuAnchorEl] = useState(null)
    const [userMenuAnchorEl, setUserMenuAnchorEl] = useState(null)

    return (
        <Mutation
            mutation={MUTATIONS.SIGN_OUT}
            onError={err => {
                setErrorMessage(STRING_TABLE.FORMS.ERRORS.SUBMIT)
            }}
            onCompleted={data => {
                if (data.signOut) {
                    setIsUserAuthenticated(false)
                } else {
                    setErrorMessage(STRING_TABLE.FORMS.ERRORS.SUBMIT)
                }
            }}
        >
            {(signOut, { loading }) =>
                loading ? (
                    <Loading />
                ) : (
                    <div className={classes.root}>
                        <CssBaseline />
                        <TopBar
                            leftButton={
                                <IconButton color="inherit" onClick={event => setMainMenuAnchorEl(event.target)}>
                                    <MenuIcon />
                                </IconButton>
                            }
                            heading="Dashboard"
                        >
                            <ClickAwayListener onClickAway={() => setMainMenuAnchorEl(null)}>
                                <div>
                                    <Menu
                                        open={mainMenuAnchorEl !== null}
                                        getContentAnchorEl={null}
                                        anchorEl={mainMenuAnchorEl}
                                        anchorOrigin={{
                                            vertical: 'bottom',
                                            horizontal: 'left',
                                        }}
                                    >
                                        <MenuItem onClick={() => false}>Sign out</MenuItem>
                                    </Menu>
                                </div>
                            </ClickAwayListener>
                            <IconButton color="inherit" onClick={event => setUserMenuAnchorEl(event.target)}>
                                <PersonIcon />
                            </IconButton>
                            <ClickAwayListener onClickAway={() => setUserMenuAnchorEl(null)}>
                                <div>
                                    <Menu
                                        open={userMenuAnchorEl !== null}
                                        getContentAnchorEl={null}
                                        anchorEl={userMenuAnchorEl}
                                        anchorOrigin={{
                                            vertical: 'bottom',
                                            horizontal: 'left',
                                        }}
                                    >
                                        <MenuItem onClick={signOut}>Sign out</MenuItem>
                                    </Menu>
                                </div>
                            </ClickAwayListener>
                        </TopBar>

                        <main className={classes.main}>
                            <div className={classes.topBarSpacer} />
                            <Typography>Nothing to see here...</Typography>
                        </main>
                    </div>
                )
            }
        </Mutation>
    )
}

export default withStyles(styles)(DashboardPage)
