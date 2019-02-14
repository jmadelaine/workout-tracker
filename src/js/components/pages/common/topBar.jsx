import React from 'react'
import { withStyles } from '@material-ui/core/styles'
import { AppBar, Toolbar, Typography, Button } from '@material-ui/core'

const styles = theme => ({
    appBar: {
        zIndex: '1300',
    },
    heading: {
        flexGrow: 1,
        padding: `0 ${theme.spacing.unit * 2}px`,
    },
})

const TopBar = props => {
    const { classes, heading, leftButton, children } = props

    return (
        <AppBar position="fixed" className={classes.appBar}>
            <Toolbar>
                {leftButton}
                <Typography variant="h6" color="inherit" className={classes.heading} noWrap>
                    {heading}
                </Typography>
                <div>{children}</div>
            </Toolbar>
        </AppBar>
    )
}

export default withStyles(styles)(TopBar)
