import React from 'react'

import { CircularProgress, withStyles } from '@material-ui/core'

const styles = theme => ({
    root: {
        zIndex: 10000,
        display: 'flex',
        flex: '1 1 auto',
    },
    container: {
        margin: 'auto',
        padding: `${theme.spacing.unit}px`,
    },
})

const Loading = props => {
    const { classes } = props
    return (
        <div className={classes.root}>
            <div className={classes.container}>
                <CircularProgress />
            </div>
        </div>
    )
}

export default withStyles(styles)(Loading)
