import React from 'react'
import { withStyles, CssBaseline } from '@material-ui/core'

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
})

const PageBase = props => {
    const { classes, children } = props
    return (
        <div className={classes.root}>
            <CssBaseline />
            <main className={classes.main}>{children}</main>
        </div>
    )
}

export default withStyles(styles)(PageBase)
