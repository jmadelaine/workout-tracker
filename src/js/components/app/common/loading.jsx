import React from 'react'

import { CircularProgress, withStyles } from '@material-ui/core'

const styles = theme => ({
    root: {
        width: '100%',
        height: '100%',
        zIndex: 10000,
    },
    container: {
        position: 'absolute',
        top: 'calc(50% - 40px)',
        left: 'calc(50% - 20px)',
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
