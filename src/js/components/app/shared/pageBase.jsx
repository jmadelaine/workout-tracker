import React from 'react'
import { withStyles, CssBaseline, IconButton, AppBar, Toolbar, Typography } from '@material-ui/core'
import ArrowBackIcon from '@material-ui/icons/ArrowBack'
import AddIcon from '@material-ui/icons/Add'
import MoreVertIcon from '@material-ui/icons/MoreVert'

const styles = theme => ({
    root: {
        display: 'flex',
        width: '100%',
        height: '100%',
        margin: '0',
    },
    main: {
        flexGrow: 1,
        maxWidth: '100%',
        flexFlow: 'column',
        display: 'flex',
    },
    topBarSpacer: theme.mixins.toolbar,
    appBar: {
        zIndex: '1300',
    },
    heading: {
        flexGrow: 1,
        padding: `0 ${theme.spacing.unit * 2}px`,
    },
})

const PageBase = props => {
    const { classes, heading, children } = props
    return (
        <div className={classes.root}>
            <CssBaseline />
            <AppBar position="fixed" className={classes.appBar}>
                <Toolbar>
                    <IconButton color="inherit">
                        <ArrowBackIcon />
                    </IconButton>
                    <Typography variant="h6" color="inherit" className={classes.heading} noWrap>
                        {heading}
                    </Typography>
                    <IconButton color="inherit">
                        <AddIcon />
                    </IconButton>
                    <IconButton color="inherit">
                        <MoreVertIcon />
                    </IconButton>
                </Toolbar>
            </AppBar>
            <main className={classes.main}>
                <div className={classes.topBarSpacer} />
                {children}
            </main>
        </div>
    )
}

export default withStyles(styles)(PageBase)
