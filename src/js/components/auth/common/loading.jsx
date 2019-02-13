import React from 'react'
import { withStyles } from '@material-ui/core/styles'
import { LinearProgress } from '@material-ui/core'

const styles = theme => ({
    loading: {
        borderTopLeftRadius: '8px',
        borderTopRightRadius: '8px',
        width: 400,
        height: 4,
        marginTop: `-${theme.spacing.unit * 2}px`,
        marginBottom: '12px',
    },
})

const Loading = props => {
    const { classes, isVisible } = props
    return isVisible && <LinearProgress className={classes.loading} />
}

export default withStyles(styles)(Loading)
