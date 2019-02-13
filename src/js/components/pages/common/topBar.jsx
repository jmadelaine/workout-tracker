import React from 'react'
import { withStyles } from '@material-ui/core/styles'
import { AppBar, Toolbar, Typography, Button } from '@material-ui/core'

const styles = theme => ({
    appBar: {
        zIndex: '1300',
    },
    heading: {
        flexGrow: 1,
    },
})

const TopBar = props => {
    const { classes, heading } = props

    return (
        <AppBar position="fixed" className={classes.appBar}>
            <Toolbar>
                <Typography variant="h6" color="inherit" className={classes.heading} noWrap>
                    {heading}
                </Typography>
                <Button color="inherit">Sign out</Button>
            </Toolbar>
        </AppBar>
    )
}

export default withStyles(styles)(TopBar)
