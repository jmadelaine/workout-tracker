import React, { Fragment } from 'react'

import { withStyles } from '@material-ui/core/styles'
import { CircularProgress, Grid } from '@material-ui/core'

const styles = theme => ({
    container: {
        position: 'absolute',
        top: 'calc(50% - 40px)',
        left: 'calc(50% - 20px)'
    }
})

const Loading = (props) => {
    const { classes } = props
    return (
        <div className={classes.container}>
            <CircularProgress />
        </div>
    )
}

export default withStyles(styles)(Loading)
